import { useMemo } from "react";
import {
  FunctionField,
  Loading,
  NumberField,
  SelectField,
  Show,
  SimpleShowLayout,
  TextField,
  UrlField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { SessionsSchema, TABLE_NAMES, UsersSchema } from "../../api/Api";
import { DateFieldFormatted } from "../others/fields/DateField";
import { ManyToOneList } from "../others/ManyToOneList";
import { OneToOneField } from "../others/OneToOneField";
import { RoleEnumSelect } from "../users/constants";

export const SessionShow = () => {
  const sessionId = useGetRecordId();
  const {
    data: session,
    isPending,
    error,
  } = useGetOne(TABLE_NAMES.Sessions, { id: sessionId as string });

  const augmentedSessionData = useMemo(() => {
    if (!session) return null;

    const participants: UsersSchema[] = session.participants || [];
    const comments: string[] = session.comments || []; // Assuming session.comments is an array of strings

    const participantsWithComments = participants.map((participant, index) => ({
      ...participant,
      comment: comments?.[index] !== undefined ? comments[index] : "N/A", // Add comment, with a fallback
    }));

    return {
      ...session,
      participants: participantsWithComments, // This new array will be used by ManyToOneList
    } as SessionsSchema;
  }, [session]);

  if (isPending) return <Loading />;
  if (error) return null;
  if (!augmentedSessionData) return null;

  return (
    <Show>
      <SimpleShowLayout record={augmentedSessionData}>
        <TextField source="id" />
        <DateFieldFormatted source="createdAt" />
        <DateFieldFormatted source="updatedAt" />
        <TextField source="deletedAt" />
        <TextField source="type" />
        <DateFieldFormatted
          showTime
          source="date"
          options={{ dateStyle: "medium", timeStyle: "short" }}
        />

        <NumberField source="maxParticipants" />
        <FunctionField
          source="cancelStatus"
          label="Session Status (Canceled/Active)"
          render={(record) => {
            return record?.cancelStatus?.id ? "Cancelled" : "Active";
          }}
        />
        {augmentedSessionData?.cancelStatus?.id && (
          <OneToOneField
            label="Cancel Info"
            resource={TABLE_NAMES.SessionCancels}
            data={augmentedSessionData.cancelStatus}
          >
            <TextField source="id" />
            <TextField source="reason" />
            <DateFieldFormatted source="createdAt" label="Cancelled At" />
          </OneToOneField>
        )}
        <OneToOneField
          label="Calendar Info"
          resource={TABLE_NAMES.Calendars}
          data={augmentedSessionData.calendarInfo}
        >
          <UrlField source="meetingLink" />
          <TextField source="status" />
        </OneToOneField>
        <OneToOneField
          label="Mentor"
          resource={TABLE_NAMES.Users}
          data={augmentedSessionData.mentor}
        >
          <TextField source="email" />
          <SelectField source="managementRole" choices={RoleEnumSelect} />
        </OneToOneField>

        <ManyToOneList
          source="participants"
          resource={TABLE_NAMES.Users}
          // record={augmentedSessionData}
        >
          <TextField source="email" />
          <SelectField source="managementRole" choices={RoleEnumSelect} />
          <TextField source="comment" label="Comment" />
        </ManyToOneList>
      </SimpleShowLayout>
    </Show>
  );
};
