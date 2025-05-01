import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const LinkEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <DateInput source="deletedAt" />
      <TextInput source="name" />
      <TextInput source="url" />
      <TextInput source="university.id" />
    </SimpleForm>
  </Edit>
);
