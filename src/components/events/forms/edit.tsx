import {
  ArrayInput,
  Edit,
  NumberInput,
  SelectInput,
  SimpleForm,
  SimpleFormIterator,
  TextArrayInput,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import {
  EventFormTypeSelect,
  EventInputTypeSelect,
} from "../../users/constants";
export const EventFormEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <SelectInput source="type" choices={EventFormTypeSelect} />
      <ArrayInput source="additionalForms" label="Questions">
        <SimpleFormIterator fullWidth={false}>
          <TranslatableInputs locales={localesList} groupKey="Form-tr">
            <TextInput source="label" />
          </TranslatableInputs>
          <SelectInput source="inputType" choices={EventInputTypeSelect} />
          <TextArrayInput
            source="options"
            helperText="Choices for SingleSelect/MultiSelect input type"
          />
        </SimpleFormIterator>
      </ArrayInput>
      <div
        style={{
          height: 2,
          width: "100%",
          marginBottom: 30,
          backgroundColor: "ButtonHighlight",
        }}
      />
      <ArrayInput source="essays">
        <SimpleFormIterator>
          <NumberInput source="maxWordLimit" />
          <TextInput source="title" label="Label" />
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Edit>
);
