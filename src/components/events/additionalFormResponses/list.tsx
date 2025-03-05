import { Datagrid, DateField, List, TextField } from "react-admin";

export const ExtraFormResponseList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="value" />
      <TextField source="multipleValues" />
    </Datagrid>
  </List>
);
