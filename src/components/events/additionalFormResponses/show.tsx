import { DateField, Show, SimpleShowLayout, TextField } from "react-admin";

export const ExtraFormResponseShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="value" />
      <TextField source="multipleValues" />
    </SimpleShowLayout>
  </Show>
);
