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

export const EventList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="title" />
      <TextField source="summary" />
      <DateField source="startDate" />
      <DateField source="endDate" />
      <DateField source="deadline" />
      <NumberField source="price" />
      <DateField source="applicationStartDate" />
      <NumberField source="content.time" />
      <TextField source="locations" />
      <ArrayField source="essays">
        <SingleFieldList>
          <ChipField source="id" />
        </SingleFieldList>
      </ArrayField>
      <TextField source="form.id" />
      <TextField source="applications" />
    </Datagrid>
  </List>
);
