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
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <DateInput source="deletedAt" />
      <BooleanInput source="emailVerified" />
      <BooleanInput source="phoneNumberVerified" />
      <TextInput source="phoneVerificationCode" />
      <DateInput source="phoneCodeExpiresAt" />
      <TextInput source="smsVerification.id" />
      <TextInput source="user.id" />
    </SimpleForm>
  </Edit>
);
