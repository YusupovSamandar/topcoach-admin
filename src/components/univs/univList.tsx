import { SelectField, SelectInput, TextField, TextInput } from "react-admin";
import { UniversitiesSchema } from "../../api/Api";
import { ResourceFilterType } from "../../configs/types";
import { ListWrapper } from "../others/ListWrapper";
import { DateFieldFormatted } from "../others/fields/DateField";
import { UniversitySectorSelect } from "../users/constants";

const resourceFilters: ResourceFilterType<UniversitiesSchema> = {
  name: <TextInput label="Name" source="name" />,
  sector: (
    <SelectInput
      label="Private/Public"
      source="sector"
      choices={UniversitySectorSelect}
    />
  ),
};

export const UnivList = () => (
  <ListWrapper filters={resourceFilters}>
    <TextField source="id" aria-readonly />
    <TextField source="name.en" />
    <TextField source="description.en" />
    <TextField source="summary.en" />
    <TextField source="notes.en" />
    <SelectField source="sector" choices={UniversitySectorSelect} />
    <TextField source="establishedIn" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <DateFieldFormatted source="deletedAt" />
  </ListWrapper>
);
