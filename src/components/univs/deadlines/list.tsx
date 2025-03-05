import { Datagrid, DateField, List, TextField } from "react-admin";

export const DeadlineList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <DateField source="date" />
      <TextField source="name" />
    </Datagrid>
  </List>
);
