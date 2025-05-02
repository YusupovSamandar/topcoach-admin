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
  <Create>
    <SimpleForm>
      <SelectInput
        source="type"
        choices={ScholarshipsSelect}
        validate={required()}
      />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" validate={required()} />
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
          parse={(value) => {
            return value === "not defined" ? null : value;
          }}
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
    </SimpleForm>
  </Create>
);
