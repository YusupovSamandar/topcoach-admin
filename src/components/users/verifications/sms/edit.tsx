import { Edit, SimpleForm, TextInput } from "react-admin";

export const SmsVerifyEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="requestId" />
      <TextInput source="status" />
      <TextInput source="statusRaw" />
    </SimpleForm>
  </Edit>
);
