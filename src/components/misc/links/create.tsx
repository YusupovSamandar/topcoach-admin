import { AutocompleteInput, ReferenceInput, TextInput } from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import CreateWrapper from "../../others/createWrapper";

export const LinkCreate = () => (
  <CreateWrapper>
    <TextInput source="name" />
    <TextInput source="url" />
    <ReferenceInput source="university.id" reference={TABLE_NAMES.Universities}>
      <AutocompleteInput
        optionText="name.en"
        optionValue="id"
        filterToQuery={(searchText) => ({ name: searchText })}
      />
    </ReferenceInput>
  </CreateWrapper>
);
