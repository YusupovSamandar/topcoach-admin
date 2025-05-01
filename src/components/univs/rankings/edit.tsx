import {
  AutocompleteInput,
  DateInput,
  Edit,
  NumberInput,
  ReferenceInput,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";
import { UnivRankSelect } from "../../users/constants";
import { TABLE_NAMES } from "../../../api/Api";

export const RankingEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <SelectInput source="type" choices={UnivRankSelect} />
      <ReferenceInput
        source="university"
        reference={TABLE_NAMES.Universities}
        perPage={200}
      >
        <AutocompleteInput
          optionText="name.en"
          optionValue="id"
          parse={(value) => {
            console.log("value", value);
            return value === "not defined" ? null : value;
          }}
        />
      </ReferenceInput>
      <NumberInput source="rank" />
    </SimpleForm>
  </Edit>
);
