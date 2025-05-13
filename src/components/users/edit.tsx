import {
  BooleanInput,
  Edit,
  ImageField,
  ImageInput,
  NumberInput,
  SelectInput,
  TabbedForm,
  TextInput,
  useRecordContext,
} from "react-admin";
import { CustomMultiSelect } from "../others/inputs/inputs/CustomMultiSelect";
import {
  fetchUniversitiesByIds,
  searchUniversities,
  transformToIdObjects,
  validateSelection,
} from "../univs/majors/utils";
import {
  LoginMethodSelect,
  MentorLevelSelect,
  MentorStatusSelect,
  ProfileRoleSelect,
  RoleEnumSelect,
} from "./constants";

export const UserEdit = () => (
  <Edit redirect="show">
    <TabbedForm syncWithLocation={false}>
      <TabbedForm.Tab label="Info" value="info">
        {/* <TextInput source="id" readOnly />
        <DateInput source="createdAt" readOnly />
        <DateInput source="updatedAt" readOnly />
        <DateInput source="deletedAt" readOnly /> */}
        <TextInput source="email" />
        <SelectInput source="loginMethod" choices={LoginMethodSelect} />
        <TextInput source="phoneNumber" />
        <NumberInput source="aiSearchLimit" />
        <SelectInput source="managementRole" choices={RoleEnumSelect} />
        {/* <TextInput source="profile.id" readOnly /> */}
        <TextInput source="profile.name" />
        <SelectInput source="profile.role" choices={ProfileRoleSelect} />
        <BooleanInput source="profile.profileComplete" />
        <ImageInput
          source="picture"
          label="Profile picture"
          // validate={[required()]}
          accept={{ "image/*": [".png", ".jpg", ".jpeg", ".gif"] }}
        >
          <ImageField source="src" title="title" />
        </ImageInput>
        {/* <ArrayInput source="resetPassword">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" />
            <DateInput source="updatedAt" />
            <DateInput source="deletedAt" />
            <TextInput source="token" />
          </SimpleFormIterator>
        </ArrayInput> */}
        {/* <TextInput source="mentorProfile.id" /> */}
      </TabbedForm.Tab>
      <TabbedForm.Tab label="Profile" value="profile">
        <TextInput source="profile.name" />
        <NumberInput source="profile.overallRating" />
      </TabbedForm.Tab>
      <TabbedForm.Tab label="Mentor Profile" value="mentor_profile">
        <MentorProfileTab />
      </TabbedForm.Tab>
      {/* <TabbedForm.Tab label="Reviews">
        <ArrayInput source="givenReviews">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" />
            <DateInput source="updatedAt" />
            <DateInput source="deletedAt" />
            <NumberInput source="rating" />
            <TextInput source="summary" />
          </SimpleFormIterator>
        </ArrayInput>
        <ArrayInput source="receivedReviews">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" />
            <DateInput source="updatedAt" />
            <DateInput source="deletedAt" />
            <NumberInput source="rating" />
            <TextInput source="summary" />
          </SimpleFormIterator>
        </ArrayInput>
      </TabbedForm.Tab>
      <TabbedForm.Tab label="sessions">
        <ArrayInput source="sessions">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" />
            <DateInput source="updatedAt" />
            <DateInput source="deletedAt" />
            <TextInput source="type" />
            <DateInput source="date" />
            <NumberInput source="maxParticipants" />
            <TextInput source="cancelStatus.id" />
            <TextInput source="calendarInfo" />
          </SimpleFormIterator>
        </ArrayInput>
        <ArrayInput source="joinedSessions">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" />
            <DateInput source="updatedAt" />
            <DateInput source="deletedAt" />
            <TextInput source="type" />
            <DateInput source="date" />
            <NumberInput source="maxParticipants" />
            <TextInput source="cancelStatus.id" />
            <TextInput source="calendarInfo" />
          </SimpleFormIterator>
        </ArrayInput>
      </TabbedForm.Tab>
      <TabbedForm.Tab label="reports">
        <ArrayInput source="reports">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" />
            <DateInput source="updatedAt" />
            <DateInput source="deletedAt" />
            <TextInput source="comment" />
            <TextInput source="reasons" />
          </SimpleFormIterator>
        </ArrayInput>
        <ArrayInput source="receivedReports">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" />
            <DateInput source="updatedAt" />
            <DateInput source="deletedAt" />
            <TextInput source="comment" />
            <TextInput source="reasons" />
          </SimpleFormIterator>
        </ArrayInput>
      </TabbedForm.Tab>
      <TabbedForm.Tab label="applications">
        <ArrayInput source="applications">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" />
            <DateInput source="updatedAt" />
            <DateInput source="deletedAt" />
            <TextInput source="fullName" />
            <TextInput source="primaryPhoneNumber" />
            <TextInput source="secondaryPhoneNumber" />
            <DateInput source="birthDate" />
            <TextInput source="email" />
            <TextInput source="status" />
            <TextInput source="essays" />
            <ArrayInput source="additionalFormResponses">
              <SimpleFormIterator>
                <TextInput source="id" />
                <DateInput source="createdAt" />
                <DateInput source="updatedAt" />
                <DateInput source="deletedAt" />
                <TextInput source="value" />
                <TextInput source="multipleValues" />
              </SimpleFormIterator>
            </ArrayInput>
          </SimpleFormIterator>
        </ArrayInput>
      </TabbedForm.Tab> */}
    </TabbedForm>
    {/* <SimpleForm> */}
    {/* <TextInput source="password.id" /> */}

    {/* <TextInput source="userTokens.id" /> */}

    {/* <TextInput source="payments" /> */}

    {/* <TextInput source="likedUniversities" /> */}
    {/* </SimpleForm> */}
  </Edit>
);

const MentorProfileTab = () => {
  const record = useRecordContext();

  // If there's no mentorProfile or it's null, don't render this tab
  if (!record?.mentorProfile) {
    return <div>No Mentor Profile</div>;
  }

  return (
    <div>
      <TextInput source="mentorProfile.title" />
      <TextInput source="mentorProfile.summary" />
      <TextInput source="mentorProfile.university" />
      <TextInput source="mentorProfile.major" />
      <SelectInput source="mentorProfile.level" choices={MentorLevelSelect} />
      <SelectInput source="mentorProfile.status" choices={MentorStatusSelect} />
      <BooleanInput source="mentorProfile.force" />
      <TextInput multiline source="mentorProfile.mentorshipValue" readOnly />
      <TextInput
        multiline
        source="mentorProfile.mentoringExperience"
        readOnly
      />
      <TextInput multiline source="mentorProfile.background" readOnly />
      <CustomMultiSelect
        source="selectedUniversities"
        label="Select Universities"
        validate={validateSelection}
        fetchOptionsFunction={searchUniversities}
        fetchByIds={fetchUniversitiesByIds}
        optionTextField="name.en"
        transformOutput={transformToIdObjects}
        placeholder="Search and select universities..."
        debounceTime={400}
        fullWidth
        helperText="Select one or more universities"
      />
      {/* <CustomManyToManyInput
        perPage={100}
        source="selectedUniversities"
        reference={TABLE_NAMES.Universities}
        label="University Degrees"
      /> */}
    </div>
  );
};
