import {
  AutocompleteInput,
  NumberInput,
  ReferenceInput,
  required,
  SelectInput,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { UnivRankSelect } from "../../users/constants";
import CreateWrapper from "../../others/createWrapper";

export const RankingCreate = () => (
  <CreateWrapper>
    <SelectInput source="type" choices={UnivRankSelect} validate={required()} />
    <NumberInput source="rank" validate={required()} />
    <ReferenceInput
      source="university.id"
      reference={TABLE_NAMES.Universities}
      perPage={200}
    >
      <AutocompleteInput
        optionText="name.en"
        optionValue="id"
        filterToQuery={(searchText) => ({ name: searchText })}
      />
    </ReferenceInput>
  </CreateWrapper>
);
