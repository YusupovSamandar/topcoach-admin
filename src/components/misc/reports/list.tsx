import { Datagrid, DateField, List, TextField } from "react-admin";

export const ReportList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="comment" />
      <TextField source="reasons" />
    </Datagrid>
  </List>
);
