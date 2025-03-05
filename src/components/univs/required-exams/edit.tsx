import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const RequiredExamEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="name" />
      <TextInput source="description" />
      <TextInput source="certification.id" />
      <TextInput source="university.id" />
    </SimpleForm>
  </Edit>
);
