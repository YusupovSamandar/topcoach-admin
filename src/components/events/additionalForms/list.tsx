import { TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const ExtraFormList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="label.en" />
    <TextField source="inputType" />
    <TextField source="options" />
  </ListWrapper>
);
