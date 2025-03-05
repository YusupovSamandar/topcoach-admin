import { DateField, Show, SimpleShowLayout, TextField } from "react-admin";

export const ExtraFormShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="label" />
      <TextField source="inputType" />
      <TextField source="options" />
    </SimpleShowLayout>
  </Show>
);
