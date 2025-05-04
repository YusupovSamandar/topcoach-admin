import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const ExtraFormResponseList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="value" />
    <TextField source="multipleValues" />
  </ListWrapper>
);
