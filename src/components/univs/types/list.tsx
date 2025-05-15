import { TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const UnivTypeList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="name.en" />
    <TextField source="notes.en" />
  </ListWrapper>
);
