import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const ScholarshipEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="type" />
      <TextInput source="name" />
      <TextInput source="url" />
      <TextInput source="university.id" />
    </SimpleForm>
  </Edit>
);
