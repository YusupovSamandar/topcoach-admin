import {
  ArrayField,
  ChipField,
  Datagrid,
  DateField,
  List,
  SingleFieldList,
  TextField,
} from "react-admin";
export const EventFormList = () => (
  <List>
    {" "}
    <Datagrid>
      {" "}
      <TextField source="id" /> <DateField source="createdAt" />{" "}
      <DateField source="updatedAt" /> <TextField source="deletedAt" />{" "}
      <ArrayField source="additionalForms">
        <SingleFieldList>
          <ChipField source="id" />
        </SingleFieldList>
      </ArrayField>{" "}
    </Datagrid>{" "}
  </List>
);
