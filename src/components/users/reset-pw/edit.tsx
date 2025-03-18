import { Edit, SimpleForm, TextInput } from "react-admin";

export const ResetPwEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="token" />
    </SimpleForm>
  </Edit>
);
