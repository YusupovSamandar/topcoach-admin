import { BooleanField, SelectInput, TextField, TextInput } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { ProfilesSchema } from "../../../api/Api";
import { ResourceFilterType } from "../../../configs/types";
import { ProfileRoleSelect } from "../constants";
import { defaultSelectFilterStyles } from "../../styles";

const resourceFilters: ResourceFilterType<ProfilesSchema> = {
  name: <TextInput label="Name" source="name" />,
  role: (
    <SelectInput
      label="Role"
      source="role"
      choices={ProfileRoleSelect}
      sx={defaultSelectFilterStyles}
    />
  ),
};

export const ProfileList = () => (
  <ListWrapper filters={resourceFilters}>
    <TextField source="name" />
    <TextField source="role" />
    <TextField source="overallRating" />
    <BooleanField source="profileComplete" />
  </ListWrapper>
);
