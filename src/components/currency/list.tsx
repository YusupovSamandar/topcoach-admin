import { Datagrid, DateField, List, TextField } from "react-admin";

export const CurrencyList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="name" />
      <TextField source="symbol" />
    </Datagrid>
  </List>
);
