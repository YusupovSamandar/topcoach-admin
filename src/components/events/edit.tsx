import {
  // ArrayInput,
  DateInput,
  Edit,
  ImageField,
  ImageInput,
  NumberInput,
  TabbedForm,
  // SimpleFormIterator,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../constants";
import { RichTextInput } from "../others/fields/RichTextInput";
import { TABLE_NAMES } from "../../api/Api";

export const EventEdit = () => (
  <Edit>
    <TabbedForm syncWithLocation={false}>
      <TabbedForm.Tab label="Basics">
        <TextInput source="id" readOnly />
        <DateInput source="createdAt" readOnly />
        <DateInput source="updatedAt" readOnly />
        <DateInput source="deletedAt" readOnly />
        <TranslatableInputs locales={localesList}>
          <TextInput source="title" />
          <TextInput source="summary" />
        </TranslatableInputs>
        <DateInput source="startDate" />
        <DateInput source="endDate" />
        <DateInput source="deadline" />
        <NumberInput source="price" />
        <DateInput source="applicationStartDate" />
        {/* <ArrayInput source="essays">
        <SimpleFormIterator>
          <TextInput source="id" />
          <DateInput source="createdAt" />
          <DateInput source="updatedAt" />
          <DateInput source="deletedAt" />
          <TextInput source="title" />
          <NumberInput source="maxWordLimit" />
          <TextInput source="userEssays" />
        </SimpleFormIterator>
      </ArrayInput> */}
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
    </TabbedForm>
  </Edit>
);
