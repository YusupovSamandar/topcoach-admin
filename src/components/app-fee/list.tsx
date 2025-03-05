import {
  Datagrid,
  DateField,
  FunctionField,
  List,
  NumberField,
  TextField,
} from "react-admin";
export const ApplicationFeeList = () => (
  <List>
    {" "}
    <Datagrid>
      {" "}
      <TextField source="id" /> <DateField source="createdAt" />{" "}
      <DateField source="updatedAt" /> <TextField source="deletedAt" />{" "}
      <NumberField source="fee" /> <TextField source="notes" />{" "}
      <FunctionField
        label="Currency"
        render={(record) => `${record.currency.name}`}
      />
      <FunctionField
        label="University"
        render={(record) => `${record.university.name}`}
      />
    </Datagrid>{" "}
  </List>
);
