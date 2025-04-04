import {
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  TextInput,
} from "react-admin";

export const PaymentEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <NumberInput source="amount" readOnly />
      <TextInput source="status" readOnly />
      <TextInput source="transactionId" readOnly />
      <TextInput source="type" readOnly />
      <TextInput source="notes" />
      <TextInput source="method" readOnly />
      <TextInput source="user.id" readOnly />
      <TextInput source="booking.id" readOnly />
    </SimpleForm>
  </Edit>
);
