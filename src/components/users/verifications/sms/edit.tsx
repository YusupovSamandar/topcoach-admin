import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const SmsVerifyEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="requestId" />
      <TextInput source="status" />
      <TextInput source="statusRaw" />
      <TextInput source="verification.id" />
    </SimpleForm>
  </Edit>
);
