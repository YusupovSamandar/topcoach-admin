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
  const [allLocaleContent, setAllLocaleContent] = useState<Record<string, any>>(
    field.value || {},
  );

  // Reference to editor instance
  const ejInstance = useRef<any>(null);

  // Previous locale for saving content during tab switches
  const previousLocale = useRef<string>(currentLocale);

  // Track if content is currently being loaded to avoid overwriting
  const isLoadingContent = useRef(false);

  // Save the editor content for the current locale
  const saveCurrentContent = useCallback(async () => {
    if (ejInstance.current && !isLoadingContent.current) {
      try {
        const savedData = await ejInstance.current.save();

        // Update content without losing other locales
        setAllLocaleContent((prev) => {
          const updated = { ...prev, [previousLocale.current]: savedData };
          // Update the field value in the form
          field.onChange(updated);
          return updated;
        });

        return savedData;
      } catch (err) {
        console.error("Error saving editor content:", err);
      }
    }
    return null;
  }, [field]);

  // Handle tab changes - save current content before switching
  const handleTabChange = async (
    _event: React.SyntheticEvent,
    newLocale: string,
  ) => {
    if (newLocale === currentLocale) return;

    // Save the current content before switching
    await saveCurrentContent();

    // Update the previous locale ref for the next save
    previousLocale.current = currentLocale;

    // Switch to the new locale
    setCurrentLocale(newLocale);
  };

  // This effect creates or updates the editor when the locale changes
  useEffect(() => {
    let editor: any = null;

    const initEditor = async () => {
      // Clean up the existing editor if it exists
      if (ejInstance.current) {
        try {
          // We already saved content in handleTabChange, so just destroy
          ejInstance.current.destroy();
          ejInstance.current = null;
        } catch (err) {
          console.error("Error destroying editor:", err);
        }
      }

      // Create a new editor for the current locale
      const editorId = `editorjs-${source.replace(/\./g, "-")}-${currentLocale}`;
      const editorData = allLocaleContent[currentLocale] || {};

      isLoadingContent.current = true;

      try {
        editor = getEditor(editorId, editorData, false, () => {
          // Store the editor instance when it's ready
          ejInstance.current = editor;
          isLoadingContent.current = false;
        });
      } catch (error) {
        console.error("Error initializing editor:", error);
        isLoadingContent.current = false;
      }
    };

    // Small timeout to ensure DOM elements are ready
    const timeoutId = setTimeout(initEditor, 50);

    // Cleanup function
    return () => {
      clearTimeout(timeoutId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLocale, allLocaleContent]);

  // Save content when component unmounts
  useEffect(() => {
    return () => {
      // Final save of content when component unmounts
      if (ejInstance.current) {
        ejInstance.current
          .save()
          .then((outputData: any) => {
            const finalContent = {
              ...allLocaleContent,
              [currentLocale]: outputData,
            };
            field.onChange(finalContent);

            // Clean up the editor instance
            ejInstance.current.destroy();
            ejInstance.current = null;
          })
          .catch((err: any) => {
            console.error("Error saving on unmount:", err);
          });
      }
    };
  }, [field, allLocaleContent, currentLocale]);

  // Handle external value changes
  useEffect(() => {
    const formValue = field.value || {};

    // Only update if the form value is different from our state
    if (JSON.stringify(formValue) !== JSON.stringify(allLocaleContent)) {
      setAllLocaleContent(formValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [field.value]);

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
        id={`editorjs-${source.replace(/\./g, "-")}-${currentLocale}`}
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
