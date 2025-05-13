import {
  DateInput,
  Edit,
  SelectInput,
  SimpleForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { EventInputTypeSelect } from "../../users/constants";

export const ExtraFormEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <TranslatableInputs locales={localesList} groupKey="Label">
        <TextInput source="label" />
      </TranslatableInputs>
      <SelectInput source="inputType" choices={EventInputTypeSelect} />
      <TextInput
        source="options"
        required={false}
        helperText="Enter comma-separated values if you choose Multiple Choice above (e.g., 'option1,option2,option3')"
        parse={(value) =>
          value ? value.split(",").map((item: any) => item.trim()) : []
        }
        format={(value) => (Array.isArray(value) ? value.join(", ") : "")}
      />
    </SimpleForm>
  </Edit>
);
