import { DateField, Show, SimpleShowLayout, TextField } from "react-admin";
export const ContactShow = () => (
  <Show>
    {" "}
    <SimpleShowLayout>
      {" "}
      <TextField source="id" /> <DateField source="createdAt" />{" "}
      <DateField source="updatedAt" /> <TextField source="deletedAt" />{" "}
      <TextField source="website" /> <TextField source="emails" />{" "}
      <TextField source="phoneNumbers" /> <TextField source="socials.id" />{" "}
      <TextField source="profile" /> <TextField source="university.id" />{" "}
    </SimpleShowLayout>{" "}
  </Show>
);
