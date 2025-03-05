import {
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  TextInput,
} from "react-admin";
export const ReviewEdit = () => (
  <Edit>
    {" "}
    <SimpleForm>
      {" "}
      <TextInput source="id" /> <DateInput source="createdAt" />{" "}
      <DateInput source="updatedAt" /> <TextInput source="deletedAt" />{" "}
      <NumberInput source="rating" /> <TextInput source="summary" />{" "}
      <TextInput source="reviewer.id" /> <TextInput source="reviewee.id" />{" "}
      <TextInput source="session.id" />{" "}
    </SimpleForm>{" "}
  </Edit>
);
