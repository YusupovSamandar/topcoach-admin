import { Datagrid, DateField, List, TextField, UrlField } from "react-admin";

export const LocationList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="address" />
      <TextField source="zipcode" />
      <TextField source="region" />
      <TextField source="country" />
      <TextField source="continent" />
      <TextField source="coordinates" />
      <UrlField source="url" />
    </Datagrid>
  </List>
);
