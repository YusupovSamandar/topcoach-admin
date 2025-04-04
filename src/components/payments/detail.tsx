import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";

export const PaymentPlanShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <NumberField source="minutes" />
      <TextField source="type" />
      <NumberField source="prices.expert" />
      <NumberField source="aiSearchCount" />
    </SimpleShowLayout>
  </Show>
);
