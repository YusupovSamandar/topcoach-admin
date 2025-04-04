import {
  DateField,
  NumberField,
  ReferenceField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";

export const PaymentShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <NumberField source="amount" />
      <TextField source="status" />
      <ReferenceField source="transactionId" reference="transactions" />
      <TextField source="type" />
      <ReferenceField source="data._id" reference="data.s" />
      <TextField source="notes" />
      <TextField source="method" />
    </SimpleShowLayout>
  </Show>
);
