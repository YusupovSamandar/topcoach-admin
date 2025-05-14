import {
  AutocompleteInput,
  NumberInput,
  ReferenceInput,
  required,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import CreateWrapper from "../../others/createWrapper";

export const ApplicationFeeCreate = () => (
  <CreateWrapper>
    <NumberInput source="fee" validate={required()} />
    <TranslatableInputs locales={localesList}>
      <TextInput source="notes" multiline maxRows={6} />
    </TranslatableInputs>
    <ReferenceInput source="university.id" reference={TABLE_NAMES.Universities}>
      <AutocompleteInput
        optionText="name.en"
        optionValue="id"
        filterToQuery={(searchText) => ({ name: searchText })}
      />
    </ReferenceInput>
    <ReferenceInput source="currency.id" reference={TABLE_NAMES.Currencies}>
      <AutocompleteInput optionText="name" optionValue="id" />
    </ReferenceInput>
  </CreateWrapper>
);
