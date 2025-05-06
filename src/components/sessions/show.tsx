import {
  DateField,
  FunctionField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { OneToOneField } from "../others/OneToOneField";
import { TABLE_NAMES } from "../../api/Api";

export const SessionShow = () => {
  const sessionId = useGetRecordId();
  const {
    data: session,
    isPending,
    error,
  } = useGetOne(TABLE_NAMES.Sessions, { id: sessionId as string });
  if (isPending || error) return null;
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateField source="createdAt" />
        <DateField source="updatedAt" />
        <TextField source="deletedAt" />
        <TextField source="type" />
        <DateField showTime source="date" />
        <NumberField source="maxParticipants" />
        <FunctionField
          source="cancelStatus"
          render={(record) => {
            return record?.cancelStatus?.id
              ? "Session Cancelled"
              : "Session Active";
          }}
        />
        {session?.cancelStatus?.id && (
          <OneToOneField
            label="Cancel Info"
            resource={TABLE_NAMES.SessionCancels}
            data={session.cancelStatus}
          >
            <TextField source="id" />
            <TextField source="reason" />
            <DateField source="createdAt" label="Cancelled At" />
          </OneToOneField>
        )}
        <OneToOneField
          label="Calendar Info"
          resource={TABLE_NAMES.Calendars}
          data={session.calendarInfo}
        >
          <TextField source="id" />
        </OneToOneField>
        <OneToOneField
          label="Mentor"
          resource={TABLE_NAMES.Users}
          data={session.mentor}
        >
          <TextField source="id" />
          <TextField source="email" />
        </OneToOneField>
      </SimpleShowLayout>
    </Show>
  );
};
