import {
  DateInput,
  Edit,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";

export const RequiredExamEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <TextInput source="name" />
      <TranslatableInputs locales={localesList}>
        <TextInput source="description" />
      </TranslatableInputs>
    </SimpleForm>
  </Edit>
);
