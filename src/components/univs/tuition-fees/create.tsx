import {
  AutocompleteInput,
  Create,
  NumberInput,
  ReferenceInput,
  required,
  SimpleForm,
  TextInput,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";

export const TuitionFeeCreate = () => (
  <Create redirect="show">
    <SimpleForm>
      <NumberInput source="fee" validate={required()} />
      <TextInput source="notes" multiline maxRows={3} />
      <ReferenceInput source="currency.id" reference={TABLE_NAMES.Currencies}>
        <AutocompleteInput
          optionText="name"
          optionValue="id"
          validate={required()}
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
      <ReferenceInput
        source="university.id"
        reference={TABLE_NAMES.Universities}
      >
        <AutocompleteInput
          optionText="name.en"
          optionValue="id"
          validate={required()}
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
    </SimpleForm>
  </Create>
);
