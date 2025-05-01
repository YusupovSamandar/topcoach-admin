import {
  DateInput,
  Edit,
  SelectInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { ScholarshipsSelect } from "../../users/constants";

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
    </SimpleForm>
  </Edit>
);
