import { Edit, SimpleForm, TextInput } from "react-admin";

export const TokenEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="refreshToken" />
      <TextInput source="googleAccess" />
      <TextInput source="googleRefresh" />
    </SimpleForm>
  </Edit>
);
