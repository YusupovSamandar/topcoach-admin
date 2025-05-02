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
  <Create>
    <SimpleForm>
      <DateInput source="date" validate={required()} />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" validate={required()} />
      </TranslatableInputs>
      <ReferenceInput
        source="university.id"
        reference={TABLE_NAMES.Universities}
      >
        <AutocompleteInput
          optionText="name.en"
          optionValue="id"
          parse={(value) => {
            return value === "not defined" ? null : value;
          }}
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
    </SimpleForm>
  </Create>
);
