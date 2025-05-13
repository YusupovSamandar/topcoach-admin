import {
  ArrayInput,
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
} from "react-admin";
export const EssayEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" /> <DateInput source="createdAt" />
      <DateInput source="updatedAt" /> <DateInput source="deletedAt" />
      <TextInput source="title" multiline maxRows={3} />
      <NumberInput source="maxWordLimit" /> <TextInput source="event.id" />
      <ArrayInput source="userEssays">
        <SimpleFormIterator>
          <TextInput source="id" />
          <DateInput source="createdAt" />
          <DateInput source="updatedAt" />
          <DateInput source="deletedAt" />
          <TextInput source="content" multiline maxRows={3} />
          <TextInput source="aiReviewContent" />
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Edit>
);
