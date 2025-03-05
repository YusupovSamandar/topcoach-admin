import { BooleanField, DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const ProfileList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="name" />
    <TextField source="role" />
    <TextField source="overallRating" />
    <BooleanField source="profileComplete" />
    <TextField source="contacts" />
    <TextField source="location" />
    <TextField source="media" />
  </ListWrapper>
);
