import {
  DateInput,
  Edit,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { CustomMultiSelect } from "../../others/inputs/inputs/CustomMultiSelect";
import {
  validateSelection,
  searchUniversities,
  fetchUniversitiesByIds,
  transformToIdObjects,
} from "../majors/utils";

export const UnivTypeEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" />
        <TextInput source="notes" multiline maxRows={3} />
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
  </Edit>
);
