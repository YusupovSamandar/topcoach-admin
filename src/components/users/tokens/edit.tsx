import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const TokenEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="refreshToken" />
      <TextInput source="googleAccess" />
      <TextInput source="googleRefresh" />
      <TextInput source="user.id" />
    </SimpleForm>
  </Edit>
);
