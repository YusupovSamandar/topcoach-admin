import { DateField, NumberField, TextField } from "react-admin";
import { ListWrapper } from "../others/ListWrapper";

export const SessionList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="type" />
    <DateField source="date" />
    <NumberField source="maxParticipants" />
    <TextField source="cancelStatus.id" />
    <TextField source="calendarInfo" />
  </ListWrapper>
);
