import {
  ArrayInput,
  DateInput,
  Edit,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
} from "react-admin";

export const ExtraFormEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="label" />
      <TextInput source="inputType" />
      <TextInput source="options" />
      <TextInput source="eventForm.id" />
      <ArrayInput source="responses">
        <SimpleFormIterator>
          <TextInput source="id" />
          <DateInput source="createdAt" />
          <DateInput source="updatedAt" />
          <TextInput source="deletedAt" />
          <TextInput source="value" />
          <TextInput source="multipleValues" />
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Edit>
);
