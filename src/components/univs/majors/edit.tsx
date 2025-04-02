import {
  DateInput,
  Edit,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";

export const MajorEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <TextInput source="deletedAt" readOnly />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" />
        <TextInput source="description" />
      </TranslatableInputs>
    </SimpleForm>
  </Edit>
);
