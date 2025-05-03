import {
  Create,
  DateInput,
  ImageField,
  ImageInput,
  NumberInput,
  required,
  TabbedForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../constants";
import { EventFormTypeEnum } from "../../api/Api";

export const MediaCreate = () => {
  const transformData = (data: any) => {
    // Initialize forms array if it doesn't exist or merge with existing
    const forms = data.forms || [{}, {}];

    // Ensure the first form object has the correct type, merging existing data
    forms[0] = { type: EventFormTypeEnum.Postgraduate };

    // Ensure the second form object has the correct type, merging existing data
    forms[1] = { type: EventFormTypeEnum.Undergraduate };

    // Return the modified data object
    return {
      ...data, // Keep other form data
      forms: forms.slice(0, 2), // Ensure only these two forms are sent, merging any user input for them
    };
  };
  return (
    <Create transform={transformData}>
      <TabbedForm syncWithLocation={false}>
        <TabbedForm.Tab label="Basics">
          <TranslatableInputs locales={localesList}>
            <TextInput source="title" />
            <TextInput source="summary" />
          </TranslatableInputs>
          <DateInput source="startDate" />
          <DateInput source="endDate" />
          <DateInput source="deadline" />
          <NumberInput source="price" />
          <DateInput source="applicationStartDate" />
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Media">
          <ImageInput
            source="picture"
            label="Event Picture"
            accept={{ "image/*": [".png", ".jpg", ".jpeg", ".gif"] }}
            validate={[required()]}
          >
            <ImageField source="src" title="title" />
          </ImageInput>
        </TabbedForm.Tab>
      </TabbedForm>
    </Create>
  );
};
