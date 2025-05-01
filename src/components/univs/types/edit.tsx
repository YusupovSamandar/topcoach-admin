import {
  DateInput,
  Edit,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";

export const UnivTypeEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" />
        <TextInput source="notes" />
      </TranslatableInputs>
    </SimpleForm>
  </Edit>
);
