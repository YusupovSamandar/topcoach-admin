import { BooleanField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const ProfileList = () => (
  <ListWrapper>
    <TextField source="name" />
    <TextField source="role" />
    <TextField source="overallRating" />
    <BooleanField source="profileComplete" />
  </ListWrapper>
);
