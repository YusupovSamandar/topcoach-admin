import {
  AutocompleteInput,
  DateInput,
  Edit,
  ReferenceInput,
  SelectInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { ScholarshipsSelect } from "../../users/constants";
import { TABLE_NAMES } from "../../../api/Api";

export const ScholarshipEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <SelectInput source="type" choices={ScholarshipsSelect} />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" />
      </TranslatableInputs>
      <TextInput source="url" />
      <ReferenceInput
        source="university.id"
        reference={TABLE_NAMES.Universities}
        perPage={200}
      >
        <AutocompleteInput
          optionText="name.en"
          optionValue="id"
          parse={(value) => {
            return value === "not defined" ? null : value;
          }}
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
    </SimpleForm>
  </Edit>
);
