import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const UnivTypeEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="name" />
      <TextInput source="notes" />
    </SimpleForm>
  </Edit>
);
