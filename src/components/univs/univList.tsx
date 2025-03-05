import { Datagrid, DateField, List, NumberField, TextField } from "react-admin";

export const UnivList = () => (
  <List>
    <Datagrid>
      <TextField source="id" aria-readonly />
      <TextField source="name" />
      <TextField source="description" />
      <TextField source="summary" />
      <TextField source="notes" />
      <NumberField source="establishedIn" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <DateField source="deletedAt" />
    </Datagrid>
  </List>
);
