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
  <Edit>
    {" "}
    <SimpleForm>
      {" "}
      <TextInput source="id" /> <DateInput source="createdAt" />{" "}
      <DateInput source="updatedAt" /> <DateInput source="deletedAt" />{" "}
      <TextInput source="title" /> <NumberInput source="maxWordLimit" />{" "}
      <TextInput source="event.id" />{" "}
      <ArrayInput source="userEssays">
        <SimpleFormIterator>
          <TextInput source="id" />
          <DateInput source="createdAt" />
          <DateInput source="updatedAt" />
          <DateInput source="deletedAt" />
          <TextInput source="content" />
          <TextInput source="aiReviewContent" />
        </SimpleFormIterator>
      </ArrayInput>{" "}
    </SimpleForm>{" "}
  </Edit>
);
