import { BooleanInput, Edit, SimpleForm, TextInput } from "react-admin";

export const ProfileEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="name" />
      <TextInput source="role" />
      <TextInput source="overallRating" />
      <BooleanInput source="profileComplete" />
    </SimpleForm>
  </Edit>
);
