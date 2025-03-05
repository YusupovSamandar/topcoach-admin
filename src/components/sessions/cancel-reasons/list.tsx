import { Datagrid, DateField, List, TextField } from "react-admin";

export const SessionCancelList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="reason" />
    </Datagrid>
  </List>
);
