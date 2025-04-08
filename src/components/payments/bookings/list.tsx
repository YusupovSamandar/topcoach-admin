import { DateField, NumberField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const BookingList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="status" />
    <NumberField source="totalMinutes" />
    <NumberField source="usedMinutes" />
  </ListWrapper>
);
