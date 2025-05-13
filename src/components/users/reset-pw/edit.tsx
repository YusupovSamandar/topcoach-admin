import { Edit, SimpleForm, TextInput } from "react-admin";

export const ResetPwEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="token" />
    </SimpleForm>
  </Edit>
);
