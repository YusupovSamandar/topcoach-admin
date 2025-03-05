import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  UrlField,
} from "react-admin";
export const MediaShow = () => (
  <Show>
    {" "}
    <SimpleShowLayout>
      {" "}
      <TextField source="id" /> <DateField source="createdAt" />{" "}
      <DateField source="updatedAt" /> <TextField source="deletedAt" />{" "}
      <UrlField source="url" /> <TextField source="type" />{" "}
    </SimpleShowLayout>{" "}
  </Show>
);
