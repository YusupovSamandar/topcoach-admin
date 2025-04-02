import { DateField, FunctionField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const AcceptanceRateList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <FunctionField source="rate" render={(record) => `${record.rate} %`} />
    <TextField source="notes.en" />
  </ListWrapper>
);
