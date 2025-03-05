import { Datagrid, DateField, List, NumberField, TextField } from "react-admin";

export const TuitionFeeList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <NumberField source="fee" />
      <TextField source="notes" />
      <TextField source="currency.id" />
    </Datagrid>
  </List>
);
