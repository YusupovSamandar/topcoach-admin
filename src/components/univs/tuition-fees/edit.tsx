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
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <TextInput source="deletedAt" readOnly />
      <NumberInput source="fee" />
      <TextInput source="notes" />
      <TextInput source="currency.id" readOnly />
    </SimpleForm>
  </Edit>
);
