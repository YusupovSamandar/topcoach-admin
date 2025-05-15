import { Box, Tab, Tabs, Typography } from "@mui/material";
import React, { useState } from "react";
import {
  ArrayInput,
  Edit,
  NumberInput,
  required,
  SelectInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
  useInput,
} from "react-admin";

// --- Define Block Types (Match your RichTextContentType) ---
const blockTypeChoices = [
  { id: "paragraph", name: "Paragraph" },
  { id: "header", name: "Header" },
  { id: "list", name: "List (Bullet)" },
  { id: "image", name: "Image" },
  { id: "code", name: "Code Block" },
  { id: "quote", name: "Quote" },
  // Add other types as needed
];

// --- Helper Component for Conditional Data Fields ---
const BlockDataInputs = ({ typeSource }: { typeSource: string }) => {
  // Get the current value of the 'type' field for this specific block item
  const { field: typeField } = useInput({ source: typeSource });
  const currentType = typeField.value;

  // Conditionally render inputs based on the selected block type
  return (
    <Box
      sx={{
        marginLeft: 2,
        borderLeft: "2px solid #ccc",
        paddingLeft: 2,
        marginBottom: 1,
      }}
    >
      {/* Common fields or specific fields based on type */}
      {(currentType === "paragraph" ||
        currentType === "header" ||
        currentType === "list" ||
        currentType === "quote") && (
        <TextInput
          source="data.text"
          label="Text"
          fullWidth
          multiline
          helperText={false}
        />
      )}
      {currentType === "header" && (
        <NumberInput
          source="data.level"
          label="Level (1-6)"
          min={1}
          max={6}
          step={1}
          helperText={false}
        />
      )}
      {currentType === "list" && (
        <SelectInput
          source="data.style"
          label="List Style"
          choices={[
            { id: "unordered", name: "Bullet" },
            { id: "ordered", name: "Numbered" },
          ]}
          defaultValue="unordered"
          helperText={false}
        />
      )}
      {currentType === "image" && (
        <>
          <TextInput
            source="data.url"
            label="Image URL"
            fullWidth
            helperText={false}
            validate={required()}
          />
          <TextInput
            source="data.caption"
            label="Caption"
            fullWidth
            helperText={false}
          />
          <SelectInput
            source="data.alignment"
            label="Alignment"
            choices={[
              { id: "left", name: "Left" },
              { id: "center", name: "Center" },
              { id: "right", name: "Right" },
            ]}
            defaultValue="center"
            helperText={false}
          />
        </>
      )}
      {currentType === "code" && (
        <TextInput
          source="data.code"
          label="Code"
          fullWidth
          multiline
          helperText={false}
          sx={{ fontFamily: "monospace" }}
        />
      )}
      {/* Add inputs for other block types (linkTool, table, checklist, embed, raw) */}
      {/* Example for linkTool (simplified) */}
      {currentType === "linkTool" && (
        <>
          <TextInput
            source="data.link"
            label="Link URL"
            fullWidth
            helperText={false}
            validate={required()}
          />
          {/* EditorJS linkTool often fetches metadata, which is complex here. We'll skip for now. */}
          <TextInput
            source="data.text"
            label="Display Text (Optional)"
            fullWidth
            helperText={false}
          />
        </>
      )}
      {/* Note: Table, Checklist, Embed would require more complex input structures */}
    </Box>
  );
};

// --- Main Edit/Create Component ---
// Using Edit as example, Create is similar
export const EventEditWithRichText = () => {
  const [currentTab, setCurrentTab] = useState(0);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };

  // Define available locales/languages
  const locales = ["en", "uz", "ru", "kk"] as const;
  const localeLabels = {
    en: "English",
    uz: "Uzbek",
    ru: "Russian",
    kk: "Karakalpak",
  };

  return (
    <Edit redirect="show">
      <SimpleForm>
        <TextInput source="id" readOnly />
        {/* Other Event fields */}
        <TextInput
          source="eventName"
          label="Event Name"
          validate={required()}
        />

        {/* --- Tabs for RichTextTranslation --- */}
        <Box
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            width: "100%",
            marginBottom: 2,
          }}
        >
          <Tabs
            value={currentTab}
            onChange={handleTabChange}
            aria-label="language tabs"
          >
            {locales.map((locale, index) => (
              <Tab
                key={locale}
                label={localeLabels[locale]}
                id={`tab-${index}`}
                aria-controls={`tabpanel-${index}`}
              />
            ))}
          </Tabs>
        </Box>

        {/* Render content for the selected tab */}
        {locales.map((locale, index) => (
          <div
            key={locale}
            role="tabpanel"
            hidden={currentTab !== index}
            id={`tabpanel-${index}`}
            aria-labelledby={`tab-${index}`}
          >
            {currentTab === index && (
              <Box sx={{ p: 0 }}>
                {" "}
                {/* Removed padding here */}
                <Typography variant="h6" gutterBottom sx={{ marginBottom: 2 }}>
                  Content ({localeLabels[locale]})
                </Typography>
                <ArrayInput
                  source={`content.${locale}.blocks`} // Target the blocks array for the current language
                  label={false} // Hide ArrayInput label, handled by Typography
                >
                  <SimpleFormIterator
                    getItemLabel={(idx) => `Block #${idx + 1}`}
                    fullWidth // Make iterator items take full width
                  >
                    {/* Input for Block Type */}
                    <SelectInput
                      source="type" // Relative to the block object
                      label="Block Type"
                      choices={blockTypeChoices}
                      validate={required()}
                      helperText={false} // Hide default helper text for cleaner UI
                      sx={{ marginBottom: 1 }} // Add some spacing
                    />

                    {/* Conditional Inputs for Block Data */}
                    {/* Pass the full source path to the type field */}
                    <BlockDataInputs typeSource="type" />
                  </SimpleFormIterator>
                </ArrayInput>
              </Box>
            )}
          </div>
        ))}
        {/* --- End Tabs --- */}
      </SimpleForm>
    </Edit>
  );
};
