import { BooleanField, DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const VerificationList = () => (
  <ListWrapper>
    <BooleanField source="emailVerified" />
    <BooleanField source="phoneNumberVerified" />
    <TextField source="phoneVerificationCode" />
    <DateField source="phoneCodeExpiresAt" />
  </ListWrapper>
);
