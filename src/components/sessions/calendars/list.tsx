import { ReferenceField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const CalendarList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <ReferenceField source="eventId" reference="events" />
    <TextField source="status" />
    <TextField source="eventLink" />
    <TextField source="meetingLink" />
    <TextField source="summary" />
    <ReferenceField source="meetingId" reference="meetings" />
  </ListWrapper>
);
