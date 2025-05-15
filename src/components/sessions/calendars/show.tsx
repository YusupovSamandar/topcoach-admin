import { ReferenceField, Show, SimpleShowLayout, TextField } from "react-admin";
import { DateFieldFormatted } from "../../others/fields/DateField";
export const CalendarShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" /> <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" /> <TextField source="deletedAt" />
      <ReferenceField source="eventId" reference="events" />
      <TextField source="status" /> <TextField source="eventLink" />
      <TextField source="meetingLink" /> <TextField source="summary" />
      <ReferenceField source="meetingId" reference="meetings" />
      <TextField source="session.id" />
    </SimpleShowLayout>
  </Show>
);
