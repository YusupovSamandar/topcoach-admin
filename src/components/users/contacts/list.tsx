import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
export const ContactList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="website" />
    <TextField source="emails" />
    <TextField source="phoneNumbers" />
    <TextField source="socials.id" />
  </ListWrapper>
);
