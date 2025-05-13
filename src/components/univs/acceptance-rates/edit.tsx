import {
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";

export const AcceptanceRateEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <DateInput source="deletedAt" />
      <NumberInput source="rate" />
      <TranslatableInputs locales={localesList}>
        <TextInput source="notes" multiline maxRows={6} />
      </TranslatableInputs>
    </SimpleForm>
  </Edit>
);
