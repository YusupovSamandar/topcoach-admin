import {
  ArrayField,
  ChipField,
  Datagrid,
  DateField,
  EmailField,
  List,
  SingleFieldList,
  TextField,
} from "react-admin";

export const ApplicationList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="fullName" />
      <TextField source="primaryPhoneNumber" />
      <TextField source="secondaryPhoneNumber" />
      <DateField source="birthDate" />
      <EmailField source="email" />
      <TextField source="status" />
      <TextField source="essays" />
      <ArrayField source="additionalFormResponses">
        <SingleFieldList>
          <ChipField source="id" />
        </SingleFieldList>
      </ArrayField>
    </Datagrid>
  </List>
);
