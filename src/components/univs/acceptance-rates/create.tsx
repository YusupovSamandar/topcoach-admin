import {
  AutocompleteInput,
  Create,
  Labeled,
  NumberInput,
  ReferenceInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { TABLE_NAMES } from "../../../api/Api";

export const AcceptanceRateCreate = () => (
  <Create redirect="show">
    <SimpleForm>
      <Labeled label="Rate in %">
        <NumberInput source="rate" max={100} min={0} />
      </Labeled>
      <TranslatableInputs locales={localesList}>
        <TextInput source="notes" />
      </TranslatableInputs>
      <ReferenceInput
        source="university.id"
        reference={TABLE_NAMES.Universities}
        perPage={200}
      >
        <AutocompleteInput
          optionText="name.en"
          optionValue="id"
          parse={(value) => {
            console.log("value", value);
            return value === "not defined" ? null : value;
          }}
        />
      </ReferenceInput>
    </SimpleForm>
  </Create>
);
