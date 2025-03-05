import {
  BooleanInput,
  DateInput,
  Edit,
  SimpleForm,
  TextInput,
} from "react-admin";

export const ProfileEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="name" />
      <TextInput source="role" />
      <TextInput source="overallRating" />
      <BooleanInput source="profileComplete" />
      <TextInput source="user.id" />
      <TextInput source="contacts" />
      <TextInput source="location" />
      <TextInput source="media" />
    </SimpleForm>
  </Edit>
);
