import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const SessionCancelEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <TextInput source="reason" multiline maxRows={3} />
      <TextInput source="session.id" readOnly />
    </SimpleForm>
  </Edit>
);
