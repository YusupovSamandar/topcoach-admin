import {
  AutocompleteInput,
  Create,
  NumberInput,
  ReferenceInput,
  required,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";

export const ApplicationFeeCreate = () => (
  <Create redirect="show">
    <SimpleForm>
      <NumberInput source="fee" validate={required()} />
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
            console.log("value", value);
            return value === "not defined" ? null : value;
          }}
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
      <ReferenceInput source="currency.id" reference={TABLE_NAMES.Currencies}>
        <AutocompleteInput
          optionText="name"
          optionValue="id"
          parse={(value) => {
            console.log("value", value);
            return value === "not defined" ? null : value;
          }}
        />
      </ReferenceInput>
    </SimpleForm>
  </Create>
);
