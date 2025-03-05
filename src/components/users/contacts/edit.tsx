import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";
export const ContactEdit = () => (
  <Edit>
    {" "}
    <SimpleForm>
      {" "}
      <TextInput source="id" /> <DateInput source="createdAt" />{" "}
      <DateInput source="updatedAt" /> <TextInput source="deletedAt" />{" "}
      <TextInput source="website" /> <TextInput source="emails" />{" "}
      <TextInput source="phoneNumbers" /> <TextInput source="socials.id" />{" "}
      <TextInput source="profile" /> <TextInput source="university.id" />{" "}
    </SimpleForm>{" "}
  </Edit>
);
