import { DateField, NumberField, ReferenceField, TextField } from "react-admin";
import { ListWrapper } from "../others/ListWrapper";

export const PaymentList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <NumberField source="amount" />
    <TextField source="status" />
    <ReferenceField source="transactionId" reference="transactions" />
    <TextField source="type" />
    <ReferenceField source="data._id" reference="data.s" />
    <TextField source="notes" />
    <TextField source="method" />
  </ListWrapper>
);
