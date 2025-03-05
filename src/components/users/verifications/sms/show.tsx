import {
  DateField,
  ReferenceField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";

export const SmsVerifyShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <ReferenceField source="requestId" reference="requests" />
      <TextField source="status" />
      <TextField source="statusRaw" />
    </SimpleShowLayout>
  </Show>
);
