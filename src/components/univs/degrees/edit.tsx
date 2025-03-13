import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const DegreeEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="name" />
      <TextInput source="description" />
    </SimpleForm>
  </Edit>
);
