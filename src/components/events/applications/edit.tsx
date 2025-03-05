import {
  ArrayInput,
  DateInput,
  Edit,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
} from "react-admin";
export const ApplicationEdit = () => (
  <Edit>
    {" "}
    <SimpleForm>
      {" "}
      <TextInput source="id" /> <DateInput source="createdAt" />{" "}
      <DateInput source="updatedAt" /> <TextInput source="deletedAt" />{" "}
      <TextInput source="fullName" /> <TextInput source="primaryPhoneNumber" />{" "}
      <TextInput source="secondaryPhoneNumber" />{" "}
      <DateInput source="birthDate" /> <TextInput source="email" />{" "}
      <TextInput source="status" /> <TextInput source="event.id" />{" "}
      <TextInput source="user.id" /> <TextInput source="essays" />{" "}
      <ArrayInput source="additionalFormResponses">
        <SimpleFormIterator>
          <TextInput source="id" />
          <DateInput source="createdAt" />
          <DateInput source="updatedAt" />
          <TextInput source="deletedAt" />
          <TextInput source="value" />
          <TextInput source="multipleValues" />
        </SimpleFormIterator>
      </ArrayInput>{" "}
    </SimpleForm>{" "}
  </Edit>
);
