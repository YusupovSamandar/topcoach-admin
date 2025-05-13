import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";
export const CalendarEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <TextInput source="eventId" readOnly />
      <TextInput source="status" readOnly />
      <TextInput source="eventLink" readOnly />
      <TextInput source="meetingLink" readOnly /> <TextInput source="summary" />
      <TextInput source="meetingId" readOnly />
      <TextInput source="session.id" readOnly />
    </SimpleForm>
  </Edit>
);
