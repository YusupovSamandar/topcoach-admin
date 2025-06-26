import { Datagrid, List, TextField } from "react-admin";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const EventBookingList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <DateFieldFormatted source="deletedAt" />
      <TextField source="status" />
      <TextField source="totalAmount" />
      <TextField source="discountAmount" />
      <TextField source="finalAmount" />
    </Datagrid>
  </List>
);
