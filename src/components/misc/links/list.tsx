import { DateField, TextField, UrlField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const LinkList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <DateField source="deletedAt" />
    <TextField source="name" />
    <UrlField source="url" />
  </ListWrapper>
);
