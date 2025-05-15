import { NumberField, SelectInput, TextField, TextInput } from "react-admin";
import { SessionsSchema } from "../../api/Api";
import { ResourceFilterType } from "../../configs/types";
import { DateFieldFormatted } from "../others/fields/DateField";
import { ListWrapper } from "../others/ListWrapper";
import { defaultSelectFilterStyles } from "../styles";
import { SessionTypesSelect } from "../users/constants";

const resourceFilters: ResourceFilterType<SessionsSchema> = {
  type: (
    <SelectInput
      label="Session Type"
      source="type"
      choices={SessionTypesSelect}
      sx={defaultSelectFilterStyles}
    />
  ),
  id: <TextInput source="id" label="Id" />,
};

export const SessionList = () => (
  <ListWrapper noCreate filters={resourceFilters}>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="type" />
    <DateFieldFormatted showTime source="date" />
    <NumberField source="maxParticipants" />
    {/* <TextField source="cancelStatus.id" /> */}
  </ListWrapper>
);
