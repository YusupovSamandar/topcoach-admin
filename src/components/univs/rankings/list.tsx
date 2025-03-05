import { Datagrid, DateField, List, NumberField, TextField } from "react-admin";

export const RankingList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="type" />
      <NumberField source="rank" />
    </Datagrid>
  </List>
);
