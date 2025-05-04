import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const ExtraFormList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="label.en" />
    <TextField source="inputType" />
    <TextField source="options" />
  </ListWrapper>
);
