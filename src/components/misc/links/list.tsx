import { Datagrid, DateField, List, TextField, UrlField } from "react-admin";

export const LinkList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="name" />
      <UrlField source="url" />
    </Datagrid>
  </List>
);
