import {
  DateField,
  EmailField,
  SelectField,
  SelectInput,
  TextField,
  TextInput,
} from "react-admin";
import { UsersSchema } from "../../api/Api";
import { ResourceFilterType } from "../../configs/types";
import { ListWrapper } from "../others/ListWrapper";
import { defaultSelectFilterStyles } from "../styles";
import { LoginMethodSelect, RoleEnumSelect } from "./constants";

const resourceFilters: ResourceFilterType<UsersSchema> = {
  phoneNumber: <TextInput label="Phone" source="phoneNumber" />,
  email: <TextInput label="Email" source="email" />,
  managementRole: (
    <SelectInput
      label="Role"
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
};

export const UserList = () => {
  return (
    <ListWrapper filters={resourceFilters}>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <DateField source="deletedAt" />
      <EmailField source="email" />
      <SelectField source="loginMethod" choices={LoginMethodSelect} />
      <TextField source="phoneNumber" />
      <SelectField source="managementRole" choices={RoleEnumSelect} />
    </ListWrapper>
  );
};
