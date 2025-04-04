import { Datagrid, DateField, List, NumberField, TextField } from "react-admin";

export const PaymentPlanList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <NumberField source="minutes" />
      <TextField source="type" />
      <NumberField source="prices.expert" />
      <NumberField source="aiSearchCount" />
    </Datagrid>
  </List>
);
