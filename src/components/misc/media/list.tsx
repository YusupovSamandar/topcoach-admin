import { Datagrid, DateField, List, TextField, UrlField } from "react-admin";

export const MediaList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <UrlField source="url" />
      <TextField source="type" />
    </Datagrid>
  </List>
);
