import {
  AutocompleteInput,
  Create,
  ReferenceInput,
  SimpleForm,
  TextInput,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";

export const LinkCreate = () => (
  <Create redirect="show">
    <SimpleForm>
      <TextInput source="name" />
      <TextInput source="url" />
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
    </SimpleForm>
  </Create>
);
