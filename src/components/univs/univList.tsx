import { TextField } from "react-admin";
import { ListWrapper } from "../others/ListWrapper";
import { DateFieldFormatted } from "../others/fields/DateField";

export const UnivList = () => (
  <ListWrapper>
    <TextField source="id" aria-readonly />
    <TextField source="name.en" />
    <TextField source="description.en" />
    <TextField source="summary.en" />
    <TextField source="notes.en" />
    <TextField source="establishedIn" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <DateFieldFormatted source="deletedAt" />
  </ListWrapper>
);
