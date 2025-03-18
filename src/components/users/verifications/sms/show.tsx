import { ReferenceField, Show, SimpleShowLayout, TextField } from "react-admin";

export const SmsVerifyShow = () => (
  <Show>
    <SimpleShowLayout>
      <ReferenceField source="requestId" reference="requests" />
      <TextField source="status" />
      <TextField source="statusRaw" />
    </SimpleShowLayout>
  </Show>
);
