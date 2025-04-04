import { Datagrid, DateField, List, NumberField, TextField } from "react-admin";

export const BookingList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="status" />
      <NumberField source="totalMinutes" />
      <NumberField source="usedMinutes" />
    </Datagrid>
  </List>
);
