import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const UnivTypeList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="name.en" />
    <TextField source="notes.en" />
  </ListWrapper>
);
