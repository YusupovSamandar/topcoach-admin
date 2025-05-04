import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const UserEssayList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="content" />
    <TextField source="aiReviewContent" />
  </ListWrapper>
);
