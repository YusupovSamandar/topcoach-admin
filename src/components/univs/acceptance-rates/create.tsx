import {
  AutocompleteInput,
  Create,
  Labeled,
  NumberInput,
  ReferenceInput,
  required,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { TABLE_NAMES } from "../../../api/Api";

export const AcceptanceRateCreate = () => (
  <Create redirect="show">
    <SimpleForm>
      <Labeled label="Rate in %">
        <NumberInput source="rate" max={100} min={0} validate={required()} />
      </Labeled>
      <TranslatableInputs locales={localesList}>
        <TextInput source="notes" />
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
