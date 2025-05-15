import { useEffect, useRef, useState } from "react";
import { getEditor } from "../../../configs/rich-text.editor";
import { Tabs, Tab } from "@mui/material";

interface Props {
  data: any;
}

export const RichTextField = ({ data }: Props) => {
  const [currentLocale, setCurrentLocale] = useState("en");
  const locales = ["en", "ru", "uz", "kk"];
  const editorId = useRef(
    `editorjs-view-${Math.random().toString(36).substring(2, 9)}`,
  ).current;
  const ejInstance = useRef<any>();
  const initialized = useRef(false);

  // Handle tab change
  const handleTabChange = (_event: React.SyntheticEvent, newValue: string) => {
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

  useEffect(() => {
    // Only initialize if data exists and we haven't initialized yet
    if (!initialized.current && !!data) {
      console.log(`Initializing editor for locale: ${currentLocale}`);
      initialized.current = true;

      const localeData = data[currentLocale] || {};

      try {
        const editor = getEditor(
          editorId,
          { ...localeData, version: "2.31.0" },
          true, // Read-only mode
          () => {
            console.log(`Editor initialized for ${currentLocale}`);
            ejInstance.current = editor;
          },
        );
      } catch (error) {
        console.error("Error initializing editor:", error);
        initialized.current = false;
      }
    }

    // Cleanup on unmount or locale change
    return () => {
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
  }, [data, currentLocale, editorId]);

  return (
    <div className="ra-field ra-field-rich-text" style={{ width: "100%" }}>
      {/* Language tabs */}
      <Tabs
        value={currentLocale}
        onChange={handleTabChange}
        indicatorColor="primary"
        textColor="primary"
        variant="fullWidth"
        sx={{ marginBottom: 2, borderBottom: 1, borderColor: "divider" }}
      >
        {locales
          .map((locale) => {
            // Only show tabs for languages that have content
            if (data && data[locale]) {
              return (
                <Tab key={locale} value={locale} label={locale.toUpperCase()} />
              );
            }
            return null;
          })
          .filter(Boolean)}
      </Tabs>

      {/* Editor container */}
      <div
        id={editorId}
        className="ra-field-editor"
        style={{
          minHeight: "400px",
          border: "1px solid #ddd",
          borderRadius: "4px",
        }}
      ></div>
    </div>
  );
};
