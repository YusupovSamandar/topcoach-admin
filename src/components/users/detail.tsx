import {
  BooleanField,
  DateField,
  EmailField,
  FunctionField,
  NumberField,
  Show,
  TabbedShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { ResourceNames } from "../../constants";
import { ManyToOneList } from "../others/ManyToOneList";
import { OneToOneField } from "../others/OneToOneField";

export const UserShow = () => {
  const userId = useGetRecordId();
  const {
    data: user,
    isPending,
    error,
  } = useGetOne(ResourceNames.users, { id: userId as string });
  if (isPending || error) return null;

  return (
    <Show>
      <TabbedShowLayout syncWithLocation={false}>
        <TabbedShowLayout.Tab label="Info">
          <TextField source="id" />
          <EmailField source="email" />
          <TextField source="loginMethod" />
          <TextField source="phoneNumber" />
          <TextField source="managementRole" />
          <OneToOneField
            label="Profile"
            resource={ResourceNames.profiles}
            data={user.profile}
          >
            <TextField source="name" />
            <TextField source="role" />
            <BooleanField source="profileComplete" />
            <NumberField source="overallRating" />
          </OneToOneField>
          <OneToOneField
            label="Mentor Profile"
            resource={ResourceNames.mentorprofiles}
            data={user.mentorProfile}
          >
            <TextField source="status" />
            <TextField source="title" />
            <TextField source="university" />
            <TextField source="major" />
          </OneToOneField>
          <OneToOneField
            label="User Verification"
            resource={ResourceNames.verifications}
            data={user.verification}
          >
            <BooleanField source="emailVerified" />
            <BooleanField source="phoneNumberVerified" />
          </OneToOneField>
          <DateField source="createdAt" record={user} />
          <DateField source="updatedAt" record={user} />
          <DateField source="deletedAt" record={user} />
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Reviews">
          <ManyToOneList source="givenReviews" resource={ResourceNames.reviews}>
            <TextField source="id" />
            <NumberField source="rating" />
            <TextField source="summary" />
          </ManyToOneList>
          <ManyToOneList
            source="receivedReviews"
            resource={ResourceNames.reviews}
          >
            <TextField source="id" />
            <NumberField source="rating" />
            <TextField source="summary" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Sessions">
          <ManyToOneList source="sessions" resource={ResourceNames.sessions}>
            <TextField source="id" />
            <TextField source="type" />
            <DateField source="date" />
            <NumberField source="maxParticipants" />
            <FunctionField
              label="Canceled"
              render={(record) => (
                <BooleanField
                  source="canceled"
                  record={{ canceled: !record.cancelSession }}
                />
              )}
            />
          </ManyToOneList>
          <ManyToOneList
            source="joinedSessions"
            resource={ResourceNames.sessions}
          >
            <TextField source="id" />
            <TextField source="type" />
            <DateField source="date" />
            <NumberField source="maxParticipants" />
            <FunctionField
              label="Canceled"
              render={(record) => (
                <BooleanField
                  source="canceled"
                  record={{ canceled: !record.cancelSession }}
                />
              )}
            />
            {/* <TextField source="cancelStatus.id" /> */}
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Applications">
          <ManyToOneList
            source="applications"
            resource={ResourceNames.applications}
          >
            <TextField source="id" />
            <TextField source="status" />
            <TextField source="fullName" />
            <EmailField source="email" />
            {/* <TextField source="primaryPhoneNumber" />
            <TextField source="secondaryPhoneNumber" />
            <DateField source="birthDate" />
            <TextField source="essays" /> */}
            {/* <ManyToOneList source="additionalFormResponses">
              <Datagrid>
                <TextField source="id" />
                <DateField source="createdAt" />
                <DateField source="updatedAt" />
                <TextField source="deletedAt" />
                <TextField source="value" />
                <TextField source="multipleValues" />
              </Datagrid>
            </ManyToOneList> */}
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Reports">
          <ManyToOneList source="reports" resource={ResourceNames.reports}>
            <TextField source="id" />
            <TextField source="comment" />
            <TextField source="reasons" />
          </ManyToOneList>
          <ManyToOneList
            source="receivedReports"
            resource={ResourceNames.reports}
          >
            <TextField source="id" />
            <TextField source="comment" />
            <TextField source="reasons" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
      </TabbedShowLayout>
      {/* <SimpleShowLayout> */}
      {/* <OneToOneField
          label="User Tokens"
          resource={ResourceNames.usertokens}
          data={user.userTokens}
        >
          <TextField source="id" />
        </OneToOneField> */}

      {/* <ManyToOneList
          source="resetPasswords"
          resource={ResourceNames.resetpasswords}
        >
          <TextField source="id" />
          <TextField source="token" />
        </ManyToOneList> */}

      {/* <TextField source="payments" record={user} />
       
        <TextField source="likedUniversities" record={user} /> */}
      {/* </SimpleShowLayout> */}
    </Show>
  );
};
