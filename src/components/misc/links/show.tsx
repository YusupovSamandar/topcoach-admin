import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  UrlField,
} from "react-admin";

export const LinkShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="name" />
      <UrlField source="url" />
    </SimpleShowLayout>
  </Show>
);
