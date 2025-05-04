import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
export const EventFormList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <TextField source="type" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
  </ListWrapper>
);
