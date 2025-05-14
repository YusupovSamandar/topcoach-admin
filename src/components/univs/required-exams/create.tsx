import {
  AutocompleteInput,
  ReferenceInput,
  required,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import CreateWrapper from "../../others/createWrapper";

export const RequiredExamCreate = () => (
  <CreateWrapper>
    <TextInput source="name" validate={required()} />
    <TranslatableInputs locales={localesList}>
      <TextInput source="description" multiline maxRows={6} />
    </TranslatableInputs>
    <ReferenceInput
      source="university.id"
      reference={TABLE_NAMES.Universities}
      perPage={200}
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
  </CreateWrapper>
);
