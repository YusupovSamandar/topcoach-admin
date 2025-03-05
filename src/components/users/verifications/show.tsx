import {
  BooleanField,
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";

export const VerificationShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <BooleanField source="emailVerified" />
      <BooleanField source="phoneNumberVerified" />
      <TextField source="phoneVerificationCode" />
      <DateField source="phoneCodeExpiresAt" />
    </SimpleShowLayout>
  </Show>
);
