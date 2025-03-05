import { Datagrid, DateField, List, NumberField, TextField } from "react-admin";

export const SessionList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="type" />
      <DateField source="date" />
      <NumberField source="maxParticipants" />
      <TextField source="cancelStatus.id" />
      <TextField source="calendarInfo" />
    </Datagrid>
  </List>
);
