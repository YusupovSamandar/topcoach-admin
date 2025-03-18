import { Edit, SimpleForm, TextArrayInput, TextInput } from "react-admin";
export const ContactEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="website" />
      <TextArrayInput source="emails" />
      <TextArrayInput source="phoneNumbers" />
    </SimpleForm>
  </Edit>
);
