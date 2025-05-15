import { BooleanField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const VerificationList = () => (
  <ListWrapper>
    <BooleanField source="emailVerified" />
    <BooleanField source="phoneNumberVerified" />
    <TextField source="phoneVerificationCode" />
    <DateFieldFormatted source="phoneCodeExpiresAt" />
  </ListWrapper>
);
