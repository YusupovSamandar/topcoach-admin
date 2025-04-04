import {
  Datagrid,
  DateField,
  List,
  NumberField,
  ReferenceField,
  TextField,
} from "react-admin";

export const PaymentList = () => (
  <List>
    <Datagrid>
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
    </Datagrid>
  </List>
);
