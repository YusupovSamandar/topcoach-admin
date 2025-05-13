import {
  AutocompleteInput,
  Create,
  ReferenceInput,
  required,
  SelectInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import { ScholarshipsSelect } from "../../users/constants";

export const ScholarshipCreate = () => (
  <Create redirect="show">
    <SimpleForm>
      <SelectInput
        source="type"
        choices={ScholarshipsSelect}
        validate={required()}
      />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" validate={required()} multiline maxRows={6} />
      </TranslatableInputs>
      <TextInput source="url" />
      <ReferenceInput
        source="university.id"
        reference={TABLE_NAMES.Universities}
        perPage={200}
      >
        <AutocompleteInput
          optionText="name.en"
          optionValue="id"
          validate={required()}
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
    </SimpleForm>
  </Create>
);
