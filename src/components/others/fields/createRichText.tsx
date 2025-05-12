import { useEffect, useRef, useState, useCallback } from "react";
import { getEditor } from "../../../configs/rich-text.editor";
import { Tabs, Tab } from "@mui/material";
import { useInput } from "react-admin";

interface Props {
  source: string;
  label?: string;
  locales?: string[];
}

export const CreateRichTextInput = (props: Props) => {
  const { source, label, locales = ["en", "ru", "uz", "kk"] } = props;
  const { field, fieldState } = useInput({ ...props });

  const [currentLocale, setCurrentLocale] = useState("en");
  const [allLocaleContent, setAllLocaleContent] = useState<any>(
    field.value || {},
  );

  const editorId = `editorjs-${source.replace(/\./g, "-")}-${currentLocale}`;
  const ejInstance = useRef<any>(null);
  // const notify = useNotify(); // notify is not used, can be removed if not needed elsewhere
  // const record = useRecordContext(); // record is not used, can be removed if not needed elsewhere

  const updateStatesWithEditorData = useCallback(
    (locale: string, editorData: any) => {
      // Use functional update for setAllLocaleContent
      setAllLocaleContent((prevAllLocaleContent: any) => {
        const newAllLocaleContent = {
          ...prevAllLocaleContent,
          [locale]: editorData,
        };
        field.onChange(newAllLocaleContent); // Update the main form's state
        return newAllLocaleContent; // Return the new state for setAllLocaleContent
      });
    },
    [field], // Now only depends on field.onChange (which is stable from useInput)
  );

  const handleTabChange = async (
    _event: React.SyntheticEvent,
    newLocale: string,
  ) => {
    const oldLocale = currentLocale;
    const currentEditor = ejInstance.current;

    if (currentEditor) {
      try {
        const outputData = await currentEditor.save();
        updateStatesWithEditorData(oldLocale, outputData);
        currentEditor.destroy();
      } catch (error) {
        console.error("Error processing old editor on tab change:", error);
      }
      ejInstance.current = null;
    }
    setCurrentLocale(newLocale);
  };

  useEffect(() => {
    // This guard prevents re-initialization if an instance for the current editorId already exists
    // and its associated onChange handler (handleEditorJsChange) hasn't changed identity.
    if (ejInstance.current) {
      // If currentLocale changed, editorId would change, and this effect would re-run.
      // The cleanup would destroy the old instance.
      // If handleEditorJsChange changed identity, this effect would re-run.
      // The cleanup would destroy the old instance (bound to old handler).
      // So, if we are here and ejInstance.current exists, it's likely for the current setup.
      return;
    }

    const editorDataForLocale = allLocaleContent[currentLocale] || {};
    let editor: any = null; // Define editor here to be accessible in onReady
    try {
      editor = getEditor(
        // Assign to the outer scope variable
        editorId,
        { ...editorDataForLocale },
        false,
        () => {
          ejInstance.current = editor; // Use the editor instance from the outer scope
        },
        // handleEditorJsChange,
      );
      if (!editor) {
        console.error("getEditor returned null for locale:", currentLocale);
      }
    } catch (error) {
      console.error(
        "Error initializing editor for locale:",
        currentLocale,
        error,
      );
    }

    return () => {
      if (ejInstance.current) {
        try {
          ejInstance.current.destroy();
        } catch (error) {
          console.error("Error destroying editor on unmount/cleanup:", error);
        }
        ejInstance.current = null;
      }
    };
  }, [editorId, currentLocale, allLocaleContent]); // Added allLocaleContent back here for initial data load

  useEffect(() => {
    const formValue = field.value || {};
    if (JSON.stringify(formValue) !== JSON.stringify(allLocaleContent)) {
      setAllLocaleContent(formValue);
    }
  }, [field.value]); // Removed allLocaleContent from dependencies

  return (
    <div className="ra-input ra-input-rich-text" style={{ width: "100%" }}>
      {label && (
        <label className="ra-input-label">
          {typeof label === "string" ? label : source}
        </label>
      )}
      {fieldState.error && (
        <span style={{ color: "red" }}>{fieldState.error.message}</span>
      )}

      <Tabs
        value={currentLocale}
        onChange={handleTabChange}
        indicatorColor="primary"
        textColor="primary"
        variant="fullWidth"
        sx={{ marginBottom: 2, borderBottom: 1, borderColor: "divider" }}
      >
        {locales.map((locale) => (
          <Tab key={locale} value={locale} label={locale.toUpperCase()} />
        ))}
      </Tabs>

      <div
        id={editorId}
        className="ra-input-editor"
        style={{
          minHeight: "400px",
          border: `1px solid ${fieldState.invalid ? "red" : "#ddd"}`,
          borderRadius: "4px",
        }}
      ></div>
    </div>
  );
};
