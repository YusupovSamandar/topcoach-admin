import { DateField, TextField, TextInput } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { ResourceFilterType } from "../../../configs/types";
import { UniversitiesSchema } from "../../../api/Api";

const resourceFilters: ResourceFilterType<UniversitiesSchema> = {
  id: <TextInput label="Id" source="id" />,
  name: <TextInput label="Name" source="name" />,
};

export const MajorList = () => (
  <ListWrapper filters={resourceFilters}>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="type" />
    <TextField source="name.en" />
    <TextField source="description.en" />
  </ListWrapper>
);
