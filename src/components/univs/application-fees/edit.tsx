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
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <NumberInput source="fee" />
      <TranslatableInputs locales={localesList}>
        <TextInput source="notes" />
      </TranslatableInputs>
      <ReferenceInput source="currency.id" reference={TABLE_NAMES.Currencies}>
        <AutocompleteInput
          optionText="name"
          optionValue="id"
          parse={(value) => {
            console.log("value", value);
            return value === "not defined" ? null : value;
          }}
        />
      </ReferenceInput>
    </SimpleForm>
  </Edit>
);
