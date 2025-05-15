import { NumberField, TextField } from "react-admin";
import { ListWrapper } from "../others/ListWrapper";
import { DateFieldFormatted } from "../others/fields/DateField";

export const EventList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="title.en" />
    <TextField source="summary.en" />
    <DateFieldFormatted source="startDate" />
    <DateFieldFormatted source="endDate" />
    <DateFieldFormatted source="deadline" />
    <NumberField source="price" />
    <DateFieldFormatted source="applicationStartDate" />
  </ListWrapper>
);
