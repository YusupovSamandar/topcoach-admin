import {
  ArrayInput,
  DateInput,
  Edit,
  NumberInput,
  SelectInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
} from "react-admin";
import { EventInputTypeSelect } from "../../users/constants";
export const EventFormEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <TextInput source="event.id" />
      <ArrayInput source="additionalForms">
        <SimpleFormIterator>
          <TextInput source="label" />
          <SelectInput source="inputType" choices={EventInputTypeSelect} />
          <TextInput
            source="options"
            required={false}
            helperText="Enter comma-separated values if you chose Multiple/Single Choice above (e.g., 'option1,option2,option3')"
            parse={(value) =>
              value ? value.split(",").map((item: any) => item.trim()) : []
            }
            format={(value) => (Array.isArray(value) ? value.join(", ") : "")}
          />
        </SimpleFormIterator>
      </ArrayInput>
      <ArrayInput source="essays">
        <SimpleFormIterator>
          <NumberInput source="maxWordLimit" />
          <TextInput source="title" label="Label" />
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Edit>
);
