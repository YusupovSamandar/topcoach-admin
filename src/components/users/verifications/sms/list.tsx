import { ReferenceField, TextField } from "react-admin";
import { ListWrapper } from "../../../others/ListWrapper";

export const SmsVerifyList = () => (
  <ListWrapper>
    <ReferenceField source="requestId" reference="requests" />
    <TextField source="status" />
    <TextField source="statusRaw" />
  </ListWrapper>
);
