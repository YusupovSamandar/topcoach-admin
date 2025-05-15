import { BooleanField, Show, SimpleShowLayout, TextField } from "react-admin";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const VerificationShow = () => (
  <Show>
    <SimpleShowLayout>
      <BooleanField source="emailVerified" />
      <BooleanField source="phoneNumberVerified" />
      <TextField source="phoneVerificationCode" />
      <DateFieldFormatted source="phoneCodeExpiresAt" />
    </SimpleShowLayout>
  </Show>
);
