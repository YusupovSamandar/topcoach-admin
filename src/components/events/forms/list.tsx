import { TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";
export const EventFormList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <TextField source="type" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
  </ListWrapper>
);
