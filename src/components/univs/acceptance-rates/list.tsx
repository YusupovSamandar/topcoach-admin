import { FunctionField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const AcceptanceRateList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <FunctionField source="rate" render={(record) => `${record.rate} %`} />
    <TextField source="notes.en" />
  </ListWrapper>
);
