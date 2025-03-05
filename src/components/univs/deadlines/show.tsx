import { DateField, Show, SimpleShowLayout, TextField } from "react-admin";

export const DeadlineShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <DateField source="date" />
      <TextField source="name" />
    </SimpleShowLayout>
  </Show>
);
