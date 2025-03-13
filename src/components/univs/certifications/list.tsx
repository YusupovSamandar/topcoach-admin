import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const CertificationList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="name" />
    <TextField source="max" />
  </ListWrapper>
);
