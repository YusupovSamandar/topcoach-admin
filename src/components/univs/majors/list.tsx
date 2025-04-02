import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const MajorList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="name.en" />
    <TextField source="description.en" />
  </ListWrapper>
);
