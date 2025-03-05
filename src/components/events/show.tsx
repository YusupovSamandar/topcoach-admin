import {
  ArrayField,
  Datagrid,
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";

export const EventShow = () => (
  <Show>
    <SimpleShowLayout>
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
        <Datagrid>
          <TextField source="id" />
          <DateField source="createdAt" />
          <DateField source="updatedAt" />
          <TextField source="deletedAt" />
          <TextField source="title" />
          <NumberField source="maxWordLimit" />
          <TextField source="userEssays" />
        </Datagrid>
      </ArrayField>
      <TextField source="form.id" />
      <TextField source="applications" />
    </SimpleShowLayout>
  </Show>
);
