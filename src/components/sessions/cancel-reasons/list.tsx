import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const SessionCancelList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="reason" />
  </ListWrapper>
);
