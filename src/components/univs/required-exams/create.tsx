import {
  AutocompleteInput,
  Create,
  ReferenceInput,
  required,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";

export const RequiredExamCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" validate={required()} />
      <TranslatableInputs locales={localesList}>
        <TextInput source="description" />
      </TranslatableInputs>
      <ReferenceInput
        source="university.id"
        reference={TABLE_NAMES.Universities}
        perPage={200}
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
      <ReferenceInput
        source="certification.id"
        reference={TABLE_NAMES.Certifications}
      >
        <AutocompleteInput
          optionText="name"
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
