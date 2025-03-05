import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const ResetPwEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="token" />
      <TextInput source="user.id" />
    </SimpleForm>
  </Edit>
);
