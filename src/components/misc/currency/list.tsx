import { Datagrid, DateField, List, TextField } from "react-admin";
import { ExchangeRatesDisplay } from "./rates/ExchangeRateDisplay";

export const CurrencyList = () => (
  <List>
    <ExchangeRatesDisplay />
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
