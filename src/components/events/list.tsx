import { DateField, NumberField, TextField } from "react-admin";
import { ListWrapper } from "../others/ListWrapper";

export const EventList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="title.en" />
    <TextField source="summary.en" />
    <DateField source="startDate" />
    <DateField source="endDate" />
    <DateField source="deadline" />
    <NumberField source="price" />
    <DateField source="applicationStartDate" />
  </ListWrapper>
);
