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
import { SessionTypesSelect } from "../users/constants";

export const SessionEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <TextInput source="deletedAt" readOnly />
      <SelectInput source="type" choices={SessionTypesSelect} />
      <DateInput source="date" />
      <NumberInput source="maxParticipants" />
      <TextInput source="cancelStatus.id" readOnly />
      <TextInput source="media" />
      <TextInput source="mentor" />
      <ArrayInput source="participants">
        <SimpleFormIterator>
          <TextInput source="id" readOnly />
          <TextInput source="email" />
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Edit>
);
