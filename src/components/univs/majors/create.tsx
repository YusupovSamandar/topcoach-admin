import {
  Create,
  required,
  SelectInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { MajorTypeSelect } from "../../users/constants";

export const MajorCreate = () => (
  <Create redirect="show">
    <SimpleForm>
      <SelectInput
        source="type"
        choices={MajorTypeSelect}
        validate={required()}
      />
      <TranslatableInputs locales={localesList}>
        <TextInput source="name" validate={required()} />
        <TextInput source="description" validate={required()} />
      </TranslatableInputs>
    </SimpleForm>
  </Create>
);
