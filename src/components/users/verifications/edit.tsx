import {
  BooleanInput,
  DateInput,
  Edit,
  SimpleForm,
  TextInput,
} from "react-admin";

export const VerificationEdit = () => (
  <Edit>
    <SimpleForm>
      <BooleanInput source="emailVerified" />
      <BooleanInput source="phoneNumberVerified" />
      <TextInput source="phoneVerificationCode" />
      <DateInput source="phoneCodeExpiresAt" />
    </SimpleForm>
  </Edit>
);
