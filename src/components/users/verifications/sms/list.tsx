import { DateField, ReferenceField, TextField } from "react-admin";
import { ListWrapper } from "../../../others/ListWrapper";

export const SmsVerifyList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <ReferenceField source="requestId" reference="requests" />
    <TextField source="status" />
    <TextField source="statusRaw" />
  </ListWrapper>
);
