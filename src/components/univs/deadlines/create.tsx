import {
  AutocompleteInput,
  Create,
  DateInput,
  ReferenceInput,
  required,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { TABLE_NAMES } from "../../../api/Api";

export const DeadlineCreate = () => (
  <Create redirect="show">
    <SimpleForm>
      <DateInput source="date" validate={required()} />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" validate={required()} multiline maxRows={3} />
      </TranslatableInputs>
      <ReferenceInput
        source="university.id"
        reference={TABLE_NAMES.Universities}
      >
        <AutocompleteInput
          optionText="name.en"
          optionValue="id"
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
    </SimpleForm>
  </Create>
);
