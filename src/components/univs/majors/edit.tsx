import {
  DateInput,
  Edit,
  SelectInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { MajorTypeSelect } from "../../users/constants";

export const MajorEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <SelectInput source="type" choices={MajorTypeSelect} />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" />
        <TextInput source="description" />
      </TranslatableInputs>
    </SimpleForm>
  </Edit>
);
