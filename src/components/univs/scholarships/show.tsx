import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  UrlField,
} from "react-admin";

export const ScholarshipShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="type" />
      <TextField source="name" />
      <UrlField source="url" />
    </SimpleShowLayout>
  </Show>
);
