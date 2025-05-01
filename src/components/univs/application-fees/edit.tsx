import {
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";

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
      <TextInput source="currency.id" readOnly />
    </SimpleForm>
  </Edit>
);
