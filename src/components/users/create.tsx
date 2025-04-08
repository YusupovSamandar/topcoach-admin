import {
  BooleanInput,
  Create,
  DateInput,
  ImageField,
  ImageInput,
  required,
  SelectInput,
  TabbedForm,
  TextArrayInput,
  TextInput,
} from "react-admin";
import { LoginMethod, RoleEnum, UserRole } from "../../api/Api";
import {
  ContinentsSelect,
  LoginMethodSelect,
  MentorLevelSelect,
  MentorStatusSelect,
  ProfileRoleSelect,
  RoleEnumSelect,
} from "./constants";

export function CreateUser() {
  return (
    <Create redirect="show">
      <TabbedForm syncWithLocation={false}>
        <TabbedForm.Tab label="Basic">
          <TextInput source="email" validate={[required()]} />
          <SelectInput
            source="loginMethod"
            choices={LoginMethodSelect}
            defaultValue={LoginMethod.Email}
            validate={[required()]}
          />
          <TextInput source="phoneNumber" />
          <SelectInput
            source="managementRole"
            choices={RoleEnumSelect}
            defaultValue={RoleEnum.User}
            validate={[required()]}
          />
          <TextInput source="profile.name" validate={[required()]} />
          <SelectInput
            source="profile.role"
            choices={ProfileRoleSelect}
            defaultValue={UserRole.Student}
            validate={[required()]}
          />
          <BooleanInput
            source="profile.profileComplete"
            defaultChecked={false}
          />
          <ImageInput
            source="picture"
            label="Profile picture"
            validate={[required()]}
            accept={{ "image/*": [".png", ".jpg", ".jpeg", ".gif"] }}
          >
            <ImageField source="src" title="title" />
          </ImageInput>
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Contacts">
          <TextArrayInput
            source="profile.contacts.emails"
            label="Additional Emails"
          />
          <TextArrayInput
            source="profile.contacts.phoneNumbers"
            label="Additional Phone Numbers"
          />
          <TextInput
            source="profile.contacts.socials.linkedin"
            label="Linkedin"
          />
          <TextInput
            source="profile.contacts.socials.facebook"
            label="Facebook"
          />
          <TextInput
            source="profile.contacts.socials.instagram"
            label="Instagram"
          />
          <TextInput
            source="profile.contacts.socials.twitter"
            label="Twitter"
          />
          <TextInput
            source="profile.contacts.socials.whatsapp"
            label="Whatsapp"
          />
          <TextInput
            source="profile.contacts.socials.telegram"
            label="Telegram"
          />
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Mentor Profile">
          <TextInput source="title" />
          <SelectInput source="status" choices={MentorStatusSelect} />
          <SelectInput source="level" choices={MentorLevelSelect} />
          <BooleanInput source="force" label={"Static Level"} />
          <TextInput source="summary" />
          <TextInput source="university" />
          <TextInput source="major" />
          <TextArrayInput source="languages" />
          <TextInput source="mentorshipValue" />
          <TextInput source="mentoringExperience" />
          <TextInput source="background" />
          <DateInput source="universityStartDate" />
          <DateInput source="universityEndDate" />
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Locations">
          <TextInput source="profile.location.address" label="Address" />
          <TextInput source="profile.location.country" label="Country" />
          <TextInput source="profile.location.zipcode" label="ZipCode" />
          <TextInput source="profile.location.region" label="Region" />
          <TextInput source="profile.location.url" label="url" />
          <SelectInput
            source="profile.location.continent"
            label="Continent"
            choices={ContinentsSelect}
          />
        </TabbedForm.Tab>
      </TabbedForm>
    </Create>
  );
}
