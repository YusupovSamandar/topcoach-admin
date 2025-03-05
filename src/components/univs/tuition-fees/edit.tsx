import {
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  TextInput,
} from "react-admin";

export const TuitionFeeEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <NumberInput source="fee" />
      <TextInput source="notes" />
      <TextInput source="currency.id" />
      <TextInput source="university.id" />
    </SimpleForm>
  </Edit>
);
