import {
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  TextInput,
} from "react-admin";

export const AcceptanceRateEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <NumberInput source="rate" />
      <TextInput source="notes" />
      <TextInput source="university.id" />
    </SimpleForm>
  </Edit>
);
