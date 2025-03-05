import { Datagrid, DateField, List, TextField } from "react-admin";

export const ExtraFormList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="label" />
      <TextField source="inputType" />
      <TextField source="options" />
    </Datagrid>
  </List>
);
