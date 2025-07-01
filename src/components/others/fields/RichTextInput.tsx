import { useEffect, useRef, useState, useCallback } from "react";
import { getEditor } from "../../../configs/rich-text.editor";
import { useRecordContext, useNotify, useDataProvider } from "react-admin";
import { Button, Tabs, Tab } from "@mui/material";

interface Props {
  source: string;
  label?: string;
  resource?: string;
  locales?: string[]; // Add locales prop
}

export const RichTextInput = (props: Props) => {
  const { source, label, resource, locales = ["en", "ru", "uz", "kk"] } = props;
  const [currentLocale, setCurrentLocale] = useState("en");

  // Keep track of all editor instances - one per locale
  const editorsRef = useRef<Record<string, any>>({});

  // Track which editors have been initialized
  const initializedLocales = useRef<Set<string>>(new Set());

  // Track initialization in progress to prevent duplicate initializations
  const initializingLocales = useRef<Set<string>>(new Set());

  const record = useRecordContext();
  const notify = useNotify();
  const dataProvider = useDataProvider();
  const [isSaving, setIsSaving] = useState(false);

  // Keep track of content for each locale
  const [contentByLocale, setContentByLocale] = useState<Record<string, any>>(
    {},
  );

  // Interval refs to properly clean up on unmount
  const intervalRefs = useRef<Record<string, NodeJS.Timeout>>({});

  // Handle tab change - simply switch the visible editor without destroying
  const handleTabChange = (_event: React.SyntheticEvent, newLocale: string) => {
    if (newLocale === currentLocale) return;
    setCurrentLocale(newLocale);
  };

  // Initialize editor function
  const initializeEditor = useCallback(
    (locale: string) => {
      // Guard against duplicate initialization attempts
      if (
        initializedLocales.current.has(locale) ||
        initializingLocales.current.has(locale)
      ) {
        return;
      }

      // Mark as initializing
      initializingLocales.current.add(locale);

      const editorId = `editorjs-${source.replace(/\./g, "-")}-${locale}`;

      // Get saved content for this locale from record
      const editorData = record?.[source]?.[locale] || {};

      try {
        console.log(`Starting initialization for ${locale} editor`);
        const editor = getEditor(
          editorId,
          { ...editorData, version: "2.31.0" },
          false,
          () => {
            console.log(`Editor for ${locale} initialized successfully`);

            // Register save handler when editor changes content
            editor.isReady.then(() => {
              // Remove from initializing set once ready
              initializingLocales.current.delete(locale);

              // Mark as fully initialized
              initializedLocales.current.add(locale);

              // Add auto-save handler - update our state when editor content changes
              const updateInterval = setInterval(() => {
                if (editor && !editor.readOnly?.isEnabled) {
                  editor
                    .save()
                    .then((outputData) => {
                      setContentByLocale((prev) => ({
                        ...prev,
                        [locale]: outputData,
                      }));
                    })
                    .catch((err) => {
                      console.log(`Auto-save error for ${locale}:`, err);
                    });
                }
              }, 2000); // Auto-save every 2 seconds

              // Store the interval for cleanup
              intervalRefs.current[locale] = updateInterval;
            });
          },
        );

        // Store editor reference
        editorsRef.current[locale] = editor;
      } catch (err) {
        console.error(`Error initializing editor for ${locale}:`, err);
        // Remove from initializing if there's an error
        initializingLocales.current.delete(locale);
      }
    },
    [record, source],
  );

  // Initialize current locale's editor (only once ever)
  useEffect(() => {
    if (record) {
      // Delay initialization to ensure DOM is ready
      const timeoutId = setTimeout(() => {
        if (!initializedLocales.current.has(currentLocale)) {
          initializeEditor(currentLocale);
        }
      }, 200);

      return () => clearTimeout(timeoutId);
    }
  }, [currentLocale, initializeEditor, record?.id]);

  // Clean up intervals on unmount
  useEffect(() => {
    return () => {
      // Clear all intervals
      Object.values(intervalRefs.current).forEach((interval) => {
        clearInterval(interval);
      });

      // Clean up all editors on unmount
      Object.values(editorsRef.current).forEach((editor) => {
        try {
          if (editor) {
            editor.destroy();
          }
        } catch (error) {
          console.error("Error destroying editor:", error);
        }
      });
    };
  }, []);

  // Manual save handler that uses dataProvider directly
  const handleManualSave = async () => {
    console.log("Save button clicked for locale:", currentLocale, {
      hasEditor: !!editorsRef.current[currentLocale],
      recordId: record?.id,
      resource,
    });

    const currentEditor = editorsRef.current[currentLocale];
    if (!currentEditor || !record?.id || !resource) {
      console.error("Missing editor instance, record ID, or resource name");
      notify("Cannot save: missing required information", { type: "error" });
      return;
    }

    try {
      setIsSaving(true);
      console.log("Manually saving editor content for locale:", currentLocale);

      // Get the current editor content
      const outputData = await currentEditor.save();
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

      // Update our local content state
      setContentByLocale((prev) => ({
        ...prev,
        [currentLocale]: outputData,
      }));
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

      {/* Multiple editor containers - one for each locale */}
      {locales.map((locale) => (
        <div
          key={locale}
          id={`editorjs-${source.replace(/\./g, "-")}-${locale}`}
          className="ra-input-editor"
          style={{
            minHeight: "400px",
            border: "1px solid #ddd",
            borderRadius: "4px",
            display: locale === currentLocale ? "block" : "none",
          }}
        />
      ))}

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
