import {
  AutocompleteInput,
  Labeled,
  NumberInput,
  ReferenceInput,
  required,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { TABLE_NAMES } from "../../../api/Api";
import CreateWrapper from "../../others/createWrapper";

export const AcceptanceRateCreate = () => (
  <CreateWrapper>
    <Labeled label="Rate in %">
      <NumberInput source="rate" max={100} min={0} validate={required()} />
    </Labeled>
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
  </CreateWrapper>
);
