import { TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const DeadlineList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <DateFieldFormatted source="date" />
    <TextField source="name.en" />
  </ListWrapper>
);
