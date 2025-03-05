import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";
export const ReviewShow = () => (
  <Show>
    {" "}
    <SimpleShowLayout>
      {" "}
      <TextField source="id" /> <DateField source="createdAt" />{" "}
      <DateField source="updatedAt" /> <TextField source="deletedAt" />{" "}
      <NumberField source="rating" /> <TextField source="summary" />{" "}
    </SimpleShowLayout>{" "}
  </Show>
);
