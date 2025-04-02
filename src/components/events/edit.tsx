import {
  // ArrayInput,
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  // SimpleFormIterator,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../constants";

export const EventEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <TextInput source="deletedAt" readOnly />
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
          <TextInput source="deletedAt" />
          <TextInput source="title" />
          <NumberInput source="maxWordLimit" />
          <TextInput source="userEssays" />
        </SimpleFormIterator>
      </ArrayInput> */}
      <TextInput source="form.id" readOnly />
    </SimpleForm>
  </Edit>
);
