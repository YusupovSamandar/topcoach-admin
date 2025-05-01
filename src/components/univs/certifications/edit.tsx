import {
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  TextInput,
} from "react-admin";

export const CertificationEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <DateInput source="deletedAt" />
      <TextInput source="name" />
      <NumberInput source="max" />
    </SimpleForm>
  </Edit>
);
