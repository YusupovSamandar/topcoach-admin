import { TextField, TextInput } from "react-admin";
import { ListWrapper } from "../others/ListWrapper";
import { DateFieldFormatted } from "../others/fields/DateField";
import { UniversitiesSchema } from "../../api/Api";
import { ResourceFilterType } from "../../configs/types";

const resourceFilters: ResourceFilterType<UniversitiesSchema> = {
  name: <TextInput label="Name" source="name" />,
};

export const UnivList = () => (
  <ListWrapper filters={resourceFilters}>
    <TextField source="id" aria-readonly />
    <TextField source="name.en" />
    <TextField source="description.en" />
    <TextField source="summary.en" />
    <TextField source="notes.en" />
    <TextField source="establishedIn" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <DateFieldFormatted source="deletedAt" />
  </ListWrapper>
);
