import { Datagrid, DateField, List, TextField } from "react-admin";

export const DegreeList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="name" />
      <TextField source="description" />
    </Datagrid>
  </List>
);
