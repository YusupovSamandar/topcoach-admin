import {
  DateInput,
  Edit,
  NumberInput,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";
import { UnivRankSelect } from "../../users/constants";

export const RankingEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <TextInput source="deletedAt" readOnly />
      <SelectInput source="type" choices={UnivRankSelect} />
      <NumberInput source="rank" />
    </SimpleForm>
  </Edit>
);
