import {
  AutocompleteInput,
  DateInput,
  Edit,
  ReferenceInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { TABLE_NAMES } from "../../../api/Api";

export const RequiredExamEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <TextInput source="name" />
      <TranslatableInputs locales={localesList}>
        <TextInput source="description" multiline maxRows={6} />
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
      <ReferenceInput
        source="certification.id"
        reference={TABLE_NAMES.Certifications}
      >
        <AutocompleteInput
          optionText="name"
          optionValue="id"
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
    </SimpleForm>
  </Edit>
);
