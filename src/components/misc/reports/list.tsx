import { Datagrid, List, TextField } from "react-admin";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const ReportList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="comment" />
      <TextField source="reasons" />
    </Datagrid>
  </List>
);
