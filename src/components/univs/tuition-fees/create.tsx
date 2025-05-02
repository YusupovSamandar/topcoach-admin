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
  <Create>
    <SimpleForm>
      <NumberInput source="fee" validate={required()} />
      <TextInput source="notes" />
      <ReferenceInput source="currency.id" reference={TABLE_NAMES.Currencies}>
        <AutocompleteInput
          optionText="name"
          optionValue="id"
          validate={required()}
          parse={(value) => {
            return value === "not defined" ? null : value;
          }}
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
          parse={(value) => {
            return value === "not defined" ? null : value;
          }}
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
    </SimpleForm>
  </Create>
);
