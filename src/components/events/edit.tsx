import {
  // ArrayInput,
  DateInput,
  Edit,
  ImageField,
  ImageInput,
  NumberInput,
  required,
  SelectInput,
  TabbedForm,
  TextArrayInput,
  // SimpleFormIterator,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../constants";
import { RichTextInput } from "../others/fields/RichTextInput";
import { TABLE_NAMES } from "../../api/Api";
import { OneToManyInput } from "../others/inputs/OneToManyInput";
import {
  ContinentsSelect,
  EventFormTypeSelect,
  EventInputTypeSelect,
} from "../users/constants";

export const EventEdit = () => {
  const transform = (data: any) => {
    // Clean the data before sending
    const cleanData = { ...data };

    if (cleanData.forms) {
      cleanData.forms = cleanData.forms.map((form: any) => {
        const cleanForm = { ...form };

        if (cleanForm.additionalForms) {
          cleanForm.additionalForms = cleanForm.additionalForms.map(
            (item: any) => {
              const { createdAt, updatedAt, deletedAt, ...cleanItem } = item;
              void createdAt, updatedAt, deletedAt; // Ignore these fields
              return cleanItem;
            },
          );
        }

        if (cleanForm.essays) {
          cleanForm.essays = cleanForm.essays.map((item: any) => {
            const { createdAt, updatedAt, deletedAt, ...cleanItem } = item;
            void createdAt, updatedAt, deletedAt; // Ignore these fields
            return cleanItem;
          });
        }

        return cleanForm;
      });
    }

    return cleanData;
  };
  return (
    <Edit redirect="show" transform={transform}>
      <TabbedForm syncWithLocation={false}>
        <TabbedForm.Tab label="General">
          <TranslatableInputs locales={localesList}>
            <TextInput source="title" multiline maxRows={3} />
            <TextInput source="summary" multiline maxRows={3} />
          </TranslatableInputs>
          <DateInput
            source="startDate"
            validate={required()}
            fullWidth={false}
          />
          <DateInput source="endDate" validate={required()} fullWidth={false} />
          <DateInput
            source="deadline"
            validate={required()}
            fullWidth={false}
          />
          <DateInput
            source="applicationStartDate"
            validate={required()}
            fullWidth={false}
          />
          <NumberInput source="price" validate={required()} fullWidth={false} />
          <OneToManyInput label="Locations" source="locations">
            <TranslatableInputs
              locales={localesList}
              groupKey="Location-fields"
            >
              <TextInput source="address" />
              <TextInput source="region" />
              <TextInput source="country" />
            </TranslatableInputs>
            <TextInput source="zipcode" />
            <SelectInput
              source="continent"
              validate={required()}
              choices={ContinentsSelect}
            />
            <TextInput source="url" />
            <TextArrayInput source="coordinates" />
          </OneToManyInput>
          <ImageInput
            source="picture"
            label="Event Picture"
            accept={{ "image/*": [".png", ".jpg", ".jpeg", ".gif"] }}
          >
            <ImageField source="src" title="title" />
          </ImageInput>
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Content">
          <RichTextInput
            source="content"
            label="Event Content"
            resource={TABLE_NAMES.Events} // Add this line to specify the resource
          />
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Event Forms">
          <OneToManyInput label="Forms" source="forms">
            <SelectInput
              source="type"
              validate={required()}
              choices={EventFormTypeSelect}
            />
            <OneToManyInput label="Questions" source="additionalForms">
              <SelectInput
                source="inputType"
                validate={required()}
                choices={EventInputTypeSelect}
              />
              <TranslatableInputs locales={localesList} groupKey="Forms-fields">
                <TextInput source="label" />
                <TextInput source="notes" multiline maxRows={3} />
              </TranslatableInputs>
              <TextArrayInput source="options" />
            </OneToManyInput>
            <OneToManyInput label="Essay Questions" source="essays">
              <TextInput source="title" multiline maxRows={3} />
              <NumberInput source="maxWordLimit" />
            </OneToManyInput>
          </OneToManyInput>
        </TabbedForm.Tab>
      </TabbedForm>
    </Edit>
  );
};
