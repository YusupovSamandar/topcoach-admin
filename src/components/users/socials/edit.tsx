import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const SocialEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="instagram" />
      <TextInput source="facebook" />
      <TextInput source="twitter" />
      <TextInput source="whatsapp" />
      <TextInput source="telegram" />
      <TextInput source="contacts.id" />
    </SimpleForm>
  </Edit>
);
