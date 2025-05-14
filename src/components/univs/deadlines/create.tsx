import {
  AutocompleteInput,
  DateInput,
  ReferenceInput,
  required,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { TABLE_NAMES } from "../../../api/Api";
import CreateWrapper from "../../others/createWrapper";

export const DeadlineCreate = () => (
  <CreateWrapper>
    <DateInput source="date" validate={required()} />
    <TranslatableInputs locales={localesList}>
      <TextInput source="name" validate={required()} multiline maxRows={3} />
    </TranslatableInputs>
    <ReferenceInput source="university.id" reference={TABLE_NAMES.Universities}>
      <AutocompleteInput
        optionText="name.en"
        optionValue="id"
        filterToQuery={(searchText) => ({ name: searchText })}
      />
    </ReferenceInput>
  </CreateWrapper>
);
