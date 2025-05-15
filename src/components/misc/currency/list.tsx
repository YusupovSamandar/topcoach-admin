import { Datagrid, List, TextField } from "react-admin";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { ExchangeRatesDisplay } from "./rates/ExchangeRateDisplay";

export const CurrencyList = () => (
  <List>
    <ExchangeRatesDisplay />
    <Datagrid>
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="name" />
      <TextField source="symbol" />
    </Datagrid>
  </List>
);
