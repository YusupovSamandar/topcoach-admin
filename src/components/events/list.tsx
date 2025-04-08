import {
  ArrayField,
  ChipField,
  Datagrid,
  DateField,
  List,
  NumberField,
  SingleFieldList,
  TextField,
} from "react-admin";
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
    <ArrayField source="essays">
      <SingleFieldList>
        <ChipField source="id" />
      </SingleFieldList>
    </ArrayField>
    <TextField source="form.id" />
    <TextField source="applications" />
  </ListWrapper>
);
