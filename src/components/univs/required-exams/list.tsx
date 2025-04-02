import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const RequiredExamList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="name" />
    <TextField source="description.en" />
    <TextField source="certification.name" />
  </ListWrapper>
);
