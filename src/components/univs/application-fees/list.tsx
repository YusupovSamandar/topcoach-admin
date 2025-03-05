import { DateField, NumberField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const ApplicationFeeList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <NumberField source="fee" />
    <TextField source="notes" />
    <TextField source="currency.id" />
  </ListWrapper>
);
