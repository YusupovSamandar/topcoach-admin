import { Datagrid, DateField, List, TextField } from "react-admin";

export const UserEssayList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="content" />
      <TextField source="aiReviewContent" />
    </Datagrid>
  </List>
);
