import { SelectInput, TextField, TextInput } from "react-admin";
import { MajorsSchema } from "../../../api/Api";
import { ResourceFilterType } from "../../../configs/types";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { ListWrapper } from "../../others/ListWrapper";
import { MajorTypeSelect } from "../../users/constants";

const resourceFilters: ResourceFilterType<MajorsSchema> = {
  id: <TextInput label="Id" source="id" />,
  name: <TextInput label="Name" source="name" />,
  type: <SelectInput label="Type" source="type" choices={MajorTypeSelect} />,
};

export const MajorList = () => (
  <ListWrapper filters={resourceFilters}>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="type" />
    <TextField source="name.en" />
    <TextField source="description.en" />
  </ListWrapper>
);
