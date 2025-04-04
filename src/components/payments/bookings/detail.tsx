import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";

export const BookingShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="status" />
      <NumberField source="totalMinutes" />
      <DateField source="usedMinutes" />
    </SimpleShowLayout>
  </Show>
);
