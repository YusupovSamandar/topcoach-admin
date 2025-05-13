import React from "react";
import {
  Create,
  required,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { CustomMultiSelect } from "../../others/inputs/inputs/CustomMultiSelect";
import {
  fetchUniversitiesByIds,
  searchUniversities,
  transformToIdObjects,
  validateSelection,
} from "../majors/utils";

export const DegreeCreate: React.FC = () => {
  return (
    <Create redirect="show">
      <SimpleForm>
        <TranslatableInputs locales={localesList}>
          <TextInput source="name" validate={required()} />
          <TextInput source="description" multiline maxRows={3} />
        </TranslatableInputs>
        <CustomMultiSelect
          source="universities"
          label="Select Universities"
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
    </Create>
  );
};
