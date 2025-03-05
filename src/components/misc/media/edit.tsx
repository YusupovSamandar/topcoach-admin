import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";
export const MediaEdit = () => (
  <Edit>
    {" "}
    <SimpleForm>
      {" "}
      <TextInput source="id" /> <DateInput source="createdAt" />{" "}
      <DateInput source="updatedAt" /> <TextInput source="deletedAt" />{" "}
      <TextInput source="url" /> <TextInput source="type" />{" "}
      <TextInput source="university.id" /> <TextInput source="blog" />{" "}
      <TextInput source="userProfile" /> <TextInput source="session" />{" "}
    </SimpleForm>{" "}
  </Edit>
);
