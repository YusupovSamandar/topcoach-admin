import {
  ArrayField,
  Datagrid,
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";
export const EventFormShow = () => (
  <Show>
    {" "}
    <SimpleShowLayout>
      {" "}
      <TextField source="id" /> <DateField source="createdAt" />{" "}
      <DateField source="updatedAt" /> <TextField source="deletedAt" />{" "}
      <ArrayField source="additionalForms">
        <Datagrid>
          <TextField source="id" />
          <DateField source="createdAt" />
          <DateField source="updatedAt" />
          <TextField source="deletedAt" />
          <TextField source="label" />
          <TextField source="inputType" />
          <TextField source="options" />
        </Datagrid>
      </ArrayField>{" "}
    </SimpleShowLayout>{" "}
  </Show>
);
