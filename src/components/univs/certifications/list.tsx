import { Datagrid, DateField, List, NumberField, TextField } from "react-admin";

export const CertificationList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="name" />
      <NumberField source="max" />
    </Datagrid>
  </List>
);
