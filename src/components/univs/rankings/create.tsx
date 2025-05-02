import {
  AutocompleteInput,
  Create,
  NumberInput,
  ReferenceInput,
  required,
  SelectInput,
  SimpleForm,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { UnivRankSelect } from "../../users/constants";

export const RankingCreate = () => (
  <Create>
    <SimpleForm>
      <SelectInput
        source="type"
        choices={UnivRankSelect}
        validate={required()}
      />
      <NumberInput source="rank" validate={required()} />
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
  </Create>
);
