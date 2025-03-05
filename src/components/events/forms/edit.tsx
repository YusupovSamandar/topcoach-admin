import {
  ArrayInput,
  DateInput,
  Edit,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
} from "react-admin";
export const EventFormEdit = () => (
  <Edit>
    {" "}
    <SimpleForm>
      {" "}
      <TextInput source="id" /> <DateInput source="createdAt" />{" "}
      <DateInput source="updatedAt" /> <TextInput source="deletedAt" />{" "}
      <TextInput source="event.id" />{" "}
      <ArrayInput source="additionalForms">
        <SimpleFormIterator>
          <TextInput source="id" />
          <DateInput source="createdAt" />
          <DateInput source="updatedAt" />
          <TextInput source="deletedAt" />
          <TextInput source="label" />
          <TextInput source="inputType" />
          <TextInput source="options" />
        </SimpleFormIterator>
      </ArrayInput>{" "}
    </SimpleForm>{" "}
  </Edit>
);
