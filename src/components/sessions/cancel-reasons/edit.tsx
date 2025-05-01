import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const SessionCancelEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <TextInput source="reason" />
      <TextInput source="session.id" readOnly />
    </SimpleForm>
  </Edit>
);
