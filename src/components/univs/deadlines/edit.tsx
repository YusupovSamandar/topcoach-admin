import {
  DateInput,
  Edit,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";

export const DeadlineEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <DateInput source="date" />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" />
      </TranslatableInputs>
    </SimpleForm>
  </Edit>
);
