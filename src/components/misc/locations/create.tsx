import {
  AutocompleteInput,
  Create,
  ReferenceInput,
  required,
  SelectInput,
  SimpleForm,
  TextArrayInput,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import { ContinentsSelect } from "../../users/constants";

export const LocationCreate = () => (
  <Create redirect="show">
    <SimpleForm>
      <TranslatableInputs locales={localesList} groupKey="Info-fields">
        <TextInput source="address" />
        <TextInput source="region" />
        <TextInput source="country" />
      </TranslatableInputs>
      <TextInput source="zipcode" />
      <SelectInput
        source="continent"
        validate={required()}
        choices={ContinentsSelect}
      />
      <TextInput source="url" />
      <TextArrayInput source="coordinates" />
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
      <ReferenceInput source="profile.id" reference={TABLE_NAMES.Profiles}>
        <AutocompleteInput
          optionText="name"
          optionValue="id"
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
      <ReferenceInput source="event.id" reference={TABLE_NAMES.Events}>
        <AutocompleteInput
          optionText="title.en"
          optionValue="id"
          filterToQuery={(searchText) => ({ title: searchText })}
        />
      </ReferenceInput>
    </SimpleForm>
  </Create>
);
