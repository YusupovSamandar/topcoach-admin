import { TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
export const ContactList = () => (
  <ListWrapper>
    <TextField source="website" />
    <TextField source="emails" />
    <TextField source="phoneNumbers" />
  </ListWrapper>
);
