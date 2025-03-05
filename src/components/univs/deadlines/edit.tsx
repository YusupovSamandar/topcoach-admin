import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const DeadlineEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <DateInput source="date" />
      <TextInput source="name" />
      <TextInput source="university.id" />
    </SimpleForm>
  </Edit>
);
