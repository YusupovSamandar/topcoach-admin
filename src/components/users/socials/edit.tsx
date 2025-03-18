import { Edit, SimpleForm, TextInput } from "react-admin";

export const SocialEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="instagram" />
      <TextInput source="facebook" />
      <TextInput source="twitter" />
      <TextInput source="whatsapp" />
      <TextInput source="telegram" />
    </SimpleForm>
  </Edit>
);
