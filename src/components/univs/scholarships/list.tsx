import { DateField, TextField, UrlField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const ScholarshipList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="type" />
    <TextField source="name.en" />
    <UrlField source="url" />
  </ListWrapper>
);
