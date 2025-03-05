import {
  ArrayInput,
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
} from "react-admin";

export const EventEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="title" />
      <TextInput source="summary" />
      <DateInput source="startDate" />
      <DateInput source="endDate" />
      <DateInput source="deadline" />
      <NumberInput source="price" />
      <DateInput source="applicationStartDate" />
      <NumberInput source="content.time" />
      <TextInput source="locations" />
      <ArrayInput source="essays">
        <SimpleFormIterator>
          <TextInput source="id" />
          <DateInput source="createdAt" />
          <DateInput source="updatedAt" />
          <TextInput source="deletedAt" />
          <TextInput source="title" />
          <NumberInput source="maxWordLimit" />
          <TextInput source="userEssays" />
        </SimpleFormIterator>
      </ArrayInput>
      <TextInput source="form.id" />
      <TextInput source="applications" />
    </SimpleForm>
  </Edit>
);
