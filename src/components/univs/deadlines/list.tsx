import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const DeadlineList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <DateField source="date" />
    <TextField source="name.en" />
  </ListWrapper>
);
