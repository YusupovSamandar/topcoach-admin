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
      <BooleanField source="emailVerified" />
      <BooleanField source="phoneNumberVerified" />
      <TextField source="phoneVerificationCode" />
      <DateField source="phoneCodeExpiresAt" />
    </SimpleShowLayout>
  </Show>
);
