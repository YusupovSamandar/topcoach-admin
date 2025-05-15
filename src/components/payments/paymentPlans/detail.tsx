import { NumberField, Show, SimpleShowLayout, TextField } from "react-admin";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const PaymentPlanShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <TextField source="deletedAt" />
      <NumberField source="minutes" />
      <TextField source="type" />
      <NumberField source="prices.expert" />
      <NumberField source="prices.senior" />
      <NumberField source="prices.junior" />
      <NumberField source="aiSearchCount" />
    </SimpleShowLayout>
  </Show>
);
