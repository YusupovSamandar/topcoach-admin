import { Datagrid, DateField, List, TextField, UrlField } from "react-admin";

export const LocationList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <DateField source="deletedAt" />
      <TextField source="address.en" />
      <TextField source="zipcode" />
      <TextField source="region.en" />
      <TextField source="country.en" />
      <TextField source="continent" />
      <TextField source="coordinates" />
      <UrlField source="url" />
    </Datagrid>
  </List>
);
