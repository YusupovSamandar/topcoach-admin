import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";
export const ApplicationEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" /> <DateInput source="createdAt" />
      <DateInput source="updatedAt" /> <DateInput source="deletedAt" />
      <TextInput source="fullName" /> <TextInput source="primaryPhoneNumber" />
      <TextInput source="secondaryPhoneNumber" />
      <DateInput source="birthDate" /> <TextInput source="email" />
      <TextInput source="status" /> <TextInput source="event.id" />
      <TextInput source="user.id" />
    </SimpleForm>
  </Edit>
);
