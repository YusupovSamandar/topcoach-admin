import { DateField, Show, SimpleShowLayout, TextField } from "react-admin";

export const TokenShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="refreshToken" />
      <TextField source="googleAccess" />
      <TextField source="googleRefresh" />
    </SimpleShowLayout>
  </Show>
);
