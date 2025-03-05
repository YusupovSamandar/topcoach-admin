import { DateField, Show, SimpleShowLayout, TextField } from "react-admin";

export const UnivTypeShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="name" />
      <TextField source="notes" />
    </SimpleShowLayout>
  </Show>
);
