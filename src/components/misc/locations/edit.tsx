import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";
export const LocationEdit = () => (
  <Edit>
    {" "}
    <SimpleForm>
      {" "}
      <TextInput source="id" /> <DateInput source="createdAt" />{" "}
      <DateInput source="updatedAt" /> <DateInput source="deletedAt" />{" "}
      <TextInput source="address" /> <TextInput source="zipcode" />{" "}
      <TextInput source="region" /> <TextInput source="country" />{" "}
      <TextInput source="continent" /> <TextInput source="coordinates" />{" "}
      <TextInput source="url" /> <TextInput source="profile" />{" "}
      <TextInput source="event" /> <TextInput source="university.id" />{" "}
    </SimpleForm>{" "}
  </Edit>
);
