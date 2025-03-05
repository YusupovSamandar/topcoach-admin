import { DateField, Show, SimpleShowLayout, TextField } from "react-admin";
export const ReportShow = () => (
  <Show>
    {" "}
    <SimpleShowLayout>
      {" "}
      <TextField source="id" /> <DateField source="createdAt" />{" "}
      <DateField source="updatedAt" /> <TextField source="deletedAt" />{" "}
      <TextField source="comment" /> <TextField source="reasons" />{" "}
    </SimpleShowLayout>{" "}
  </Show>
);
