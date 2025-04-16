import { TextField, TextInput } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { ContactsSchema } from "../../../api/Api";
import { ResourceFilterType } from "../../../configs/types";

const resourceFilters: ResourceFilterType<ContactsSchema> = {
  phoneNumbers: <TextInput label="Phone Number" source="phoneNumbers" />,
};
void resourceFilters;
// filter doesnt work for arrays
export const ContactList = () => (
  <ListWrapper>
    <TextField source="website" />
    <TextField source="emails" />
    <TextField source="phoneNumbers" />
  </ListWrapper>
);
