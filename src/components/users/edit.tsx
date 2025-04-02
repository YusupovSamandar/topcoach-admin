import {
  BooleanInput,
  Edit,
  ImageField,
  ImageInput,
  required,
  SelectInput,
  TabbedForm,
  TextInput,
} from "react-admin";
import {
  LoginMethodSelect,
  ProfileRoleSelect,
  RoleEnumSelect,
} from "./constants";

export const UserEdit = () => (
  <Edit>
    <TabbedForm syncWithLocation={false}>
      <TabbedForm.Tab label="Info">
        {/* <TextInput source="id" readOnly />
        <DateInput source="createdAt" readOnly />
        <DateInput source="updatedAt" readOnly />
        <TextInput source="deletedAt" readOnly /> */}
        <TextInput source="email" />
        <SelectInput source="loginMethod" choices={LoginMethodSelect} />
        <TextInput source="phoneNumber" />
        <SelectInput source="managementRole" choices={RoleEnumSelect} />
        {/* <TextInput source="profile.id" readOnly /> */}
        <TextInput source="profile.name" />
        <SelectInput source="profile.role" choices={ProfileRoleSelect} />
        <BooleanInput source="profile.profileComplete" />
        <ImageInput
          source="picture"
          label="Profile picture"
          validate={[required()]}
          accept={{ "image/*": [".png", ".jpg", ".jpeg", ".gif"] }}
        >
          <ImageField source="src" title="title" />
        </ImageInput>
        {/* <ArrayInput source="resetPassword">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" />
            <DateInput source="updatedAt" />
            <TextInput source="deletedAt" />
            <TextInput source="token" />
          </SimpleFormIterator>
        </ArrayInput> */}
        {/* <TextInput source="mentorProfile.id" /> */}
      </TabbedForm.Tab>
      {/* <TabbedForm.Tab label="Reviews">
        <ArrayInput source="givenReviews">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" />
            <DateInput source="updatedAt" />
            <TextInput source="deletedAt" />
            <NumberInput source="rating" />
            <TextInput source="summary" />
          </SimpleFormIterator>
        </ArrayInput>
        <ArrayInput source="receivedReviews">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" />
            <DateInput source="updatedAt" />
            <TextInput source="deletedAt" />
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
            <TextInput source="deletedAt" />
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
            <TextInput source="deletedAt" />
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
            <TextInput source="deletedAt" />
            <TextInput source="comment" />
            <TextInput source="reasons" />
          </SimpleFormIterator>
        </ArrayInput>
        <ArrayInput source="receivedReports">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" />
            <DateInput source="updatedAt" />
            <TextInput source="deletedAt" />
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
            <TextInput source="deletedAt" />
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
                <TextInput source="deletedAt" />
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
