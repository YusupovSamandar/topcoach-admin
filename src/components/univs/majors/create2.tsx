import React from "react";
import {
  Create,
  required,
  SelectInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { CustomMultiSelect } from "../../others/inputs/inputs/CustomMultiSelect";
import { localesList } from "../../../constants";
import { MajorTypeSelect } from "../../users/constants";
import {
  fetchUniversitiesByIds,
  searchUniversities,
  transformToIdObjects,
  validateSelection,
} from "./utils";

export const MajorCreate2: React.FC = () => {
  return (
    <Create redirect="show">
      <SimpleForm>
        <SelectInput
          source="type"
          choices={MajorTypeSelect}
          validate={required()}
        />

        <TranslatableInputs locales={localesList}>
          <TextInput source="name" validate={required()} />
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
          // --- Optional Styling/Behavior ---
          placeholder="Search and select universities..."
          debounceTime={400}
          fullWidth
          helperText="Select one or more universities"
        />
      </SimpleForm>
    </Create>
  );
};
