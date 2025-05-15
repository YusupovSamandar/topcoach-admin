import {
  BooleanInput,
  EmailField,
  SelectField,
  SelectInput,
  TextField,
  TextInput,
} from "react-admin";
import { ListWrapper } from "../others/ListWrapper";
import { defaultSelectFilterStyles } from "../styles";
import {
  LoginMethodSelect,
  MentorStatusSelect,
  ProfileRoleSelect,
  RoleEnumSelect,
} from "./constants";
import { DateFieldFormatted } from "../others/fields/DateField";

// TODO: no need for keys, causing issues with nested fields
const resourceFilters = {
  name: <TextInput label="Name" source="profile.name" />,
  phoneNumber: <TextInput label="Phone" source="phoneNumber" />,
  email: <TextInput label="Email" source="email" />,
  aiSearchLimit: (
    <SelectInput
      label="Mentor Status"
      source="mentorProfile.status"
      choices={MentorStatusSelect}
      sx={defaultSelectFilterStyles}
    />
  ),
  managementRole: (
    <SelectInput
      label="Management Role"
      source="managementRole"
      choices={RoleEnumSelect}
      sx={defaultSelectFilterStyles}
    />
  ),
  loginMethod: (
    <SelectInput
      label="Login Method"
      source="loginMethod"
      choices={LoginMethodSelect}
      sx={defaultSelectFilterStyles}
    />
  ),
  profile: (
    <SelectInput
      label="Profile Role"
      source="profile.role"
      choices={ProfileRoleSelect}
      sx={defaultSelectFilterStyles}
    />
  ),
  profileComplete: (
    <BooleanInput
      label="Profile Complete"
      source="profile.profileComplete"
      defaultValue={false}
    />
  ),
};

export const UserList = () => {
  return (
    <ListWrapper filters={resourceFilters}>
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <DateFieldFormatted source="deletedAt" />
      <TextField source="profile.name" />
      <EmailField source="email" />
      <SelectField source="loginMethod" choices={LoginMethodSelect} />
      <TextField source="phoneNumber" />
      <TextField source="profile.role" />
      <SelectField source="managementRole" choices={RoleEnumSelect} />
    </ListWrapper>
  );
};
