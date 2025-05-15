import {
  BooleanField,
  EmailField,
  FunctionField,
  ImageField,
  NumberField,
  SelectField,
  Show,
  TabbedShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { TABLE_NAMES } from "../../api/Api";
import { DateFieldFormatted } from "../others/fields/DateField";
import ManyToManyField from "../others/fields/ManyToManyField";
import { ManyToOneList } from "../others/ManyToOneList";
import { OneToOneField } from "../others/OneToOneField";
import {
  ApplicationStatusSelect,
  LoginMethodSelect,
  MediaTypeSelect,
  MentorStatusSelect,
  ProfileRoleSelect,
  RoleEnumSelect,
  SessionTypeSelect,
} from "./constants";

export const UserShow = () => {
  const userId = useGetRecordId();
  const {
    data: user,
    isPending,
    error,
  } = useGetOne(TABLE_NAMES.Users, { id: userId as string });
  if (isPending || error) return null;

  return (
    <Show>
      <TabbedShowLayout syncWithLocation={false}>
        <TabbedShowLayout.Tab label="Info">
          <TextField source="id" />
          <EmailField source="email" />
          <SelectField source="loginMethod" choices={LoginMethodSelect} />
          <TextField source="phoneNumber" />
          <SelectField source="managementRole" choices={RoleEnumSelect} />
          <OneToOneField
            label="Profile"
            resource={TABLE_NAMES.Profiles}
            data={user.profile}
          >
            <TextField source="name" />
            <SelectField source="role" choices={ProfileRoleSelect} />
            <BooleanField source="profileComplete" />
            <NumberField source="overallRating" />
          </OneToOneField>
          <OneToOneField
            label="Mentor Profile"
            resource={TABLE_NAMES.MentorProfiles}
            data={user.mentorProfile}
          >
            <SelectField source="status" choices={MentorStatusSelect} />
            <TextField source="title" />
            <TextField source="university" />
            <TextField source="major" />
          </OneToOneField>
          <ManyToManyField
            data={user.selectedUniversities}
            label="Mentor Universities"
            labelKey="name.en"
            resource={TABLE_NAMES.Universities}
          />
          <ManyToOneList source="profile.media" resource={TABLE_NAMES.Media}>
            <FunctionField
              label="Preview"
              source="media"
              render={(record: any) => {
                if (record.type === "video")
                  return (
                    <video
                      controls
                      src={`${record.url}`}
                      style={{ maxWidth: "100%", maxHeight: "300px" }}
                    />
                  );
                else return <ImageField source="url" />;
              }}
            />
            <SelectField source="type" choices={MediaTypeSelect} />
            <TextField source="tags" />
          </ManyToOneList>
          <OneToOneField
            label="User Verification"
            resource={TABLE_NAMES.UserVerifications}
            data={user.verification}
          >
            <BooleanField source="emailVerified" />
            <BooleanField source="phoneNumberVerified" />
          </OneToOneField>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Reviews">
          <ManyToOneList source="givenReviews" resource={TABLE_NAMES.Reviews}>
            {/* <TextField source="id" /> */}
            <NumberField source="rating" />
            <TextField source="summary" />
          </ManyToOneList>
          <ManyToOneList
            source="receivedReviews"
            resource={TABLE_NAMES.Reviews}
          >
            {/* <TextField source="id" /> */}
            <NumberField source="rating" />
            <TextField source="summary" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Created Sessions">
          <ManyToOneList source="sessions" resource={TABLE_NAMES.Sessions}>
            {/* <TextField source="id" /> */}
            <SelectField source="type" choices={SessionTypeSelect} />
            <DateFieldFormatted showTime source="date" />
            <NumberField source="maxParticipants" />
            <FunctionField
              label="Canceled"
              render={(record) => {
                console.log("record", record);
                return (
                  <BooleanField
                    source="canceled"
                    record={{ canceled: !!record.cancelStatus }}
                  />
                );
              }}
            />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Joined Sessions">
          <ManyToOneList
            source="joinedSessions"
            resource={TABLE_NAMES.Sessions}
          >
            {/* <TextField source="id" /> */}
            <SelectField source="type" choices={SessionTypeSelect} />
            <DateFieldFormatted showTime source="date" />
            <NumberField source="maxParticipants" />
            <FunctionField
              label="Canceled"
              render={(record) => (
                <BooleanField
                  source="canceled"
                  record={{ canceled: !!record.cancelStatus }}
                />
              )}
            />
            {/* <TextField source="cancelStatus.id" /> */}
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Applications">
          <ManyToOneList
            source="applications"
            resource={TABLE_NAMES.Applications}
          >
            {/* <TextField source="id" /> */}
            <SelectField source="status" choices={ApplicationStatusSelect} />
            <TextField source="fullName" />
            <EmailField source="email" />
            {/* <TextField source="primaryPhoneNumber" />
            <TextField source="secondaryPhoneNumber" />
            <DateFieldFormatted source="birthDate" />
            <TextField source="essays" /> */}
            {/* <ManyToOneList source="additionalFormResponses">
              <Datagrid>
                <TextField source="id" />
                <DateFieldFormatted source="createdAt" />
                <DateFieldFormatted source="updatedAt" />
                <TextField source="deletedAt" />
                <TextField source="value" />
                <TextField source="multipleValues" />
              </Datagrid>
            </ManyToOneList> */}
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Reports">
          <ManyToOneList source="reports" resource={TABLE_NAMES.Reports}>
            {/* <TextField source="id" /> */}
            <TextField source="comment" />
            <TextField source="reasons" />
          </ManyToOneList>
          <ManyToOneList
            source="receivedReports"
            resource={TABLE_NAMES.Reports}
          >
            {/* <TextField source="id" /> */}
            <TextField source="comment" />
            <TextField source="reasons" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Bookings">
          <ManyToOneList
            source="studentBookings"
            resource={TABLE_NAMES.Bookings}
          >
            <TextField source="id" />
            <TextField source="status" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
      </TabbedShowLayout>
      {/* <SimpleShowLayout> */}
      {/* <OneToOneField
          label="User Tokens"
          resource={TABLE_NAMES.usertokens}
          data={user.userTokens}
        >
          <TextField source="id" />
        </OneToOneField> */}

      {/* <ManyToOneList
          source="resetPasswords"
          resource={TABLE_NAMES.resetpasswords}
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
