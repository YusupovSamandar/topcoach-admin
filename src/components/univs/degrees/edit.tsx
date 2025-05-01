import {
  DateInput,
  Edit,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";

export const DegreeEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <DateInput source="deletedAt" />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" />
        <TextInput source="description" />
      </TranslatableInputs>
    </SimpleForm>
  </Edit>
);
