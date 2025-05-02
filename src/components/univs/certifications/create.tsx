import {
  Create,
  NumberInput,
  required,
  SimpleForm,
  TextInput,
} from "react-admin";

export const CertificationCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" validate={required()} />
      <NumberInput source="max" label="Certification's Maximum" />
    </SimpleForm>
  </Create>
);
