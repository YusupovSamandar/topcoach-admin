import {
  ArrayInput,
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
} from "react-admin";

export const SessionEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="type" />
      <DateInput source="date" />
      <NumberInput source="maxParticipants" />
      <TextInput source="cancelStatus.id" />
      <TextInput source="media" />
      <TextInput source="mentor" />
      <ArrayInput source="participants">
        <SimpleFormIterator>
          <TextInput source="id" />
          <DateInput source="createdAt" />
          <DateInput source="updatedAt" />
          <TextInput source="deletedAt" />
          <TextInput source="email" />
          <TextInput source="loginMethod" />
          <TextInput source="phoneNumber" />
          <TextInput source="managementRole" />
        </SimpleFormIterator>
      </ArrayInput>
      <TextInput source="reviews" />
      <TextInput source="calendarInfo" />
    </SimpleForm>
  </Edit>
);
