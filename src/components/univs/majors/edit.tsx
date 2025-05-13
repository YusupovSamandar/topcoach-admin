import {
  DateInput,
  Edit,
  SelectInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { MajorTypeSelect } from "../../users/constants";
import { CustomMultiSelect } from "../../others/inputs/inputs/CustomMultiSelect";
import {
  fetchUniversitiesByIds,
  searchUniversities,
  transformToIdObjects,
  validateSelection,
} from "./utils";

export const MajorEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <SelectInput source="type" choices={MajorTypeSelect} />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" />
        <TextInput source="description" multiline maxRows={3} />
      </TranslatableInputs>
      <CustomMultiSelect
        source="universities"
        label="Select Universities (MUI)"
        validate={validateSelection}
        fetchOptionsFunction={searchUniversities}
        fetchByIds={fetchUniversitiesByIds}
        optionTextField="name.en"
        transformOutput={transformToIdObjects}
        placeholder="Search and select universities..."
        debounceTime={400}
        fullWidth
        helperText="Select one or more universities"
      />
    </SimpleForm>
  </Edit>
);
