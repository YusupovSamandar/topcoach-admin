import { BooleanField, DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const VerificationList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <BooleanField source="emailVerified" />
    <BooleanField source="phoneNumberVerified" />
    <TextField source="phoneVerificationCode" />
    <DateField source="phoneCodeExpiresAt" />
  </ListWrapper>
);
