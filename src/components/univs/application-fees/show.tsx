import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";

export const ApplicationFeeShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <NumberField source="fee" />
      <TextField source="notes" />
      <TextField source="currency.id" />
    </SimpleShowLayout>
  </Show>
);
