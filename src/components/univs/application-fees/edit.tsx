import {
  AutocompleteInput,
  DateInput,
  Edit,
  NumberInput,
  ReferenceInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { TABLE_NAMES } from "../../../api/Api";

export const ApplicationFeeEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <NumberInput source="fee" />
      <TranslatableInputs locales={localesList}>
        <TextInput source="notes" multiline maxRows={6} />
      </TranslatableInputs>
      <ReferenceInput source="currency.id" reference={TABLE_NAMES.Currencies}>
        <AutocompleteInput optionText="name" optionValue="id" />
      </ReferenceInput>
    </SimpleForm>
  </Edit>
);
