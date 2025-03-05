import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const SessionCancelEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="reason" />
      <TextInput source="session.id" />
    </SimpleForm>
  </Edit>
);
