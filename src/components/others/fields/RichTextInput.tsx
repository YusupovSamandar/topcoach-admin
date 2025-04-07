import { useEffect, useRef, useState } from "react";
import { getEditor } from "../../../configs/rich-text.editor";
import { useRecordContext, useNotify, useDataProvider } from "react-admin";
import { Button, Tabs, Tab, Box } from "@mui/material";

interface Props {
  source: string;
  label?: string;
  resource?: string;
  locales?: string[]; // Add locales prop
}

export const RichTextInput = (props: Props) => {
  const { source, label, resource, locales = ["en", "ru", "uz", "kk"] } = props;
  const [currentLocale, setCurrentLocale] = useState("en");
  const editorId = `editorjs-${source.replace(/\./g, "-")}-${currentLocale}`;
  const ejInstance = useRef<any>(null);
  const initialized = useRef(false);
  const record = useRecordContext();
  const notify = useNotify();
  const dataProvider = useDataProvider();
  const [isSaving, setIsSaving] = useState(false);

  // Handle tab change
  const handleTabChange = (event: React.SyntheticEvent, newValue: string) => {
    // Clean up current editor before switching
    if (ejInstance.current) {
      try {
        ejInstance.current.destroy();
      } catch (error) {
        console.error("Error destroying editor:", error);
      }
      ejInstance.current = null;
      initialized.current = false;
    }
    setCurrentLocale(newValue);
  };

  // Initialize editor when component mounts or locale changes
  useEffect(() => {
    console.log(
      "Effect running for locale:",
      currentLocale,
      "initialized:",
      initialized.current,
      "ejInstance:",
      ejInstance.current,
    );

    if (record && !ejInstance.current && !initialized.current) {
      console.log("Attempting to initialize editor for locale:", currentLocale);
      initialized.current = true;

      const editorData = record[source]?.[currentLocale] || {};
      console.log("Editor data for locale:", currentLocale, editorData);

      try {
        const editor = getEditor(
          editorId,
          { ...editorData, version: "2.31.0" },
          false,
          () => {
            ejInstance.current = editor;
          },
        );

        if (!editor) {
          console.error("getEditor returned null");
        }
      } catch (error) {
        console.error("Error initializing editor:", error);
      }
    }

    // Cleanup on unmount or locale change
    return () => {
      console.log(
        "Cleanup running for locale:",
        currentLocale,
        "ejInstance:",
        ejInstance.current,
      );
      if (ejInstance.current) {
        try {
          ejInstance.current.destroy();
        } catch (error) {
          console.error("Error destroying editor:", error);
        }
        ejInstance.current = null;
        initialized.current = false;
      }
    };
  }, [record?.id, source, editorId, currentLocale]); // Added currentLocale dependency

  // Manual save handler that uses dataProvider directly
  const handleManualSave = async () => {
    console.log("Save button clicked for locale:", currentLocale, {
      hasEditor: !!ejInstance.current,
      recordId: record?.id,
      resource,
    });

    if (!ejInstance.current || !record?.id || !resource) {
      console.error("Missing editor instance, record ID, or resource name");
      notify("Cannot save: missing required information", { type: "error" });
      return;
    }

    try {
      setIsSaving(true);
      console.log("Manually saving editor content for locale:", currentLocale);

      // Get the current editor content
      const outputData = await ejInstance.current.save();
      console.log("Editor data to save for locale:", currentLocale, outputData);

      // Create an update object with existing content plus the updated language
      const contentUpdate = { ...(record[source] || {}) };
      contentUpdate[currentLocale] = outputData;

      // Use dataProvider directly to update just this field
      const response = await dataProvider.update(resource, {
        id: record.id,
        data: {
          [source]: contentUpdate,
        },
        previousData: record,
      });

      console.log("Update response:", response);
      notify(`Content for ${currentLocale} saved successfully`, {
        type: "success",
      });
    } catch (error) {
      console.error("Error saving content:", error);
      notify(`Error saving content for ${currentLocale}`, { type: "error" });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="ra-input ra-input-rich-text" style={{ width: "100%" }}>
      {label && <label className="ra-input-label">{label}</label>}

      {/* Language tabs */}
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

      {/* Editor container */}
      <div
        id={editorId}
        className="ra-input-editor"
        style={{
          minHeight: "400px",
          border: "1px solid #ddd",
          borderRadius: "4px",
        }}
      ></div>

      {/* Save button */}
      <div
        style={{
          marginTop: "8px",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={handleManualSave}
          disabled={isSaving}
        >
          {isSaving
            ? `Saving ${currentLocale.toUpperCase()}...`
            : `Save ${currentLocale.toUpperCase()} Content`}
        </Button>
      </div>
    </div>
  );
};
