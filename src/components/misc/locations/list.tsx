import {
  SelectField,
  SelectInput,
  TextField,
  TextInput,
  UrlField,
} from "react-admin";
import { LocationsSchema } from "../../../api/Api";
import { ResourceFilterType } from "../../../configs/types";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { ListWrapper } from "../../others/ListWrapper";
import { ContinentsSelect } from "../../users/constants";

const resourceFilters: ResourceFilterType<LocationsSchema> = {
  id: <TextInput source="id" label="ID" />,
  continent: (
    <SelectInput
      source="continent"
      label="Continent"
      choices={ContinentsSelect}
    />
  ),
};

export const LocationList = () => (
  <ListWrapper filters={resourceFilters}>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <DateFieldFormatted source="deletedAt" />
    <TextField source="address.en" />
    <TextField source="zipcode" />
    <TextField source="region.en" />
    <TextField source="country.en" />
    <SelectField source="continent" choices={ContinentsSelect} />
    <TextField source="coordinates" />
    <UrlField source="url" />
  </ListWrapper>
);
