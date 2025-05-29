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

  // Keep track of all editor instances - one per locale
  const editorsRef = useRef<Record<string, any>>({});

  // Track which editors have been initialized
  const initializedLocales = useRef<Set<string>>(new Set());

  // Track initialization in progress to prevent duplicate initializations
  const initializingLocales = useRef<Set<string>>(new Set());

  // Keep track of content for each locale
  const [contentByLocale, setContentByLocale] = useState<Record<string, any>>(
    field.value || {},
  );

  // Interval refs to properly clean up on unmount
  const intervalRefs = useRef<Record<string, NodeJS.Timeout>>({});

  // Handle tab change - simply switch the visible editor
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

      const editorId = `editorjs-${locale}`;

      // Get saved content for this locale
      const content = contentByLocale[locale] || {};

      try {
        console.log(`Starting initialization for ${locale} editor`);
        const editor = getEditor(editorId, content, false, () => {
          console.log(`Editor for ${locale} initialized successfully`);

          // Register save handler when editor changes content
          editor.isReady.then(() => {
            // Remove from initializing set once ready
            initializingLocales.current.delete(locale);

            // Mark as fully initialized
            initializedLocales.current.add(locale);

            // Add save handler - update our state when editor content changes
            const updateInterval = setInterval(() => {
              if (editor && !editor.readOnly.isEnabled) {
                editor
                  .save()
                  .then((outputData) => {
                    setContentByLocale((prev) => {
                      const updated = {
                        ...prev,
                        [locale]: outputData,
                      };
                      field.onChange(updated);
                      return updated;
                    });
                  })
                  .catch((err) => {
                    console.log(`Auto-save error for ${locale}:`, err);
                  });
              }
            }, 2000); // Auto-save every 2 seconds

            // Store the interval for cleanup
            intervalRefs.current[locale] = updateInterval;
          });
        });

        // Store editor reference
        editorsRef.current[locale] = editor;
      } catch (err) {
        console.error(`Error initializing editor for ${locale}:`, err);
        // Remove from initializing if there's an error
        initializingLocales.current.delete(locale);
      }
    },
    [contentByLocale, field],
  );

  // Initialize current locale's editor (only once ever)
  useEffect(() => {
    // Delay initialization to ensure DOM is ready and avoid React StrictMode double render issues
    const timeoutId = setTimeout(() => {
      if (!initializedLocales.current.has(currentLocale)) {
        initializeEditor(currentLocale);
      }
    }, 200);

    return () => clearTimeout(timeoutId);
  }, [currentLocale, initializeEditor]);

  // Clean up intervals on unmount
  useEffect(() => {
    return () => {
      // Clear all intervals
      Object.values(intervalRefs.current).forEach((interval) => {
        clearInterval(interval);
      });
    };
  }, []);

  // Update our state if field value changes externally
  useEffect(() => {
    if (
      field.value &&
      JSON.stringify(field.value) !== JSON.stringify(contentByLocale)
    ) {
      setContentByLocale(field.value);
    }
  }, [field.value, contentByLocale]);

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

      {/* Multiple editor containers - one for each locale */}
      {locales.map((locale) => (
        <div
          key={locale}
          id={`editorjs-${locale}`}
          className="ra-input-editor"
          style={{
            minHeight: "400px",
            border: `1px solid ${fieldState.invalid ? "red" : "#ddd"}`,
            borderRadius: "4px",
            display: locale === currentLocale ? "block" : "none",
          }}
        />
      ))}
    </div>
  );
};
