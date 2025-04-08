import {
  DateField,
  ReferenceField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";
export const CalendarShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" /> <DateField source="createdAt" />
      <DateField source="updatedAt" /> <TextField source="deletedAt" />
      <ReferenceField source="eventId" reference="events" />
      <TextField source="status" /> <TextField source="eventLink" />
      <TextField source="meetingLink" /> <TextField source="summary" />
      <ReferenceField source="meetingId" reference="meetings" />
      <TextField source="session.id" />
    </SimpleShowLayout>
  </Show>
);
