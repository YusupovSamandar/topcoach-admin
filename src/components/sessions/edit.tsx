import {
  DateInput,
  Edit,
  NumberInput,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";
import { SessionTypesSelect } from "../users/constants";
import { CustomManyToManyInput } from "../others/inputs/ManyToManyInput";
import { TABLE_NAMES } from "../../api/Api";

export const SessionEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <SelectInput source="type" choices={SessionTypesSelect} />
      <DateInput source="date" />
      <NumberInput source="maxParticipants" />
      <TextInput source="cancelStatus.id" readOnly />
      <CustomManyToManyInput
        source="participants"
        reference={TABLE_NAMES.Users}
        label="Participants"
        optionText="profile.name"
        searchParam="profile.name"
      />
    </SimpleForm>
  </Edit>
);
