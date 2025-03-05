import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";

export const SessionShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="type" />
      <DateField source="date" />
      <NumberField source="maxParticipants" />
      <TextField source="cancelStatus.id" />
      <TextField source="calendarInfo" />
    </SimpleShowLayout>
  </Show>
);
