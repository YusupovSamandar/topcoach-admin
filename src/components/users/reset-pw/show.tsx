import { DateField, Show, SimpleShowLayout, TextField } from "react-admin";

export const ResetPwShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="token" />
    </SimpleShowLayout>
  </Show>
);
