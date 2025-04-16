import { DateField, NumberField, SelectInput, TextField } from "react-admin";
import { ListWrapper } from "../others/ListWrapper";
import { ResourceFilterType } from "../../configs/types";
import { SessionsSchema } from "../../api/Api";
import { SessionTypesSelect } from "../users/constants";
import { defaultSelectFilterStyles } from "../styles";

const resourceFilters: ResourceFilterType<SessionsSchema> = {
  type: (
    <SelectInput
      label="Session Type"
      source="type"
      choices={SessionTypesSelect}
      sx={defaultSelectFilterStyles}
    />
  ),
};

export const SessionList = () => (
  <ListWrapper filters={resourceFilters}>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="type" />
    <DateField source="date" />
    <NumberField source="maxParticipants" />
    {/* <TextField source="cancelStatus.id" /> */}
    <TextField source="calendarInfo" />
  </ListWrapper>
);
