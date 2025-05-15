import { TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const UserEssayList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="content" />
    <TextField source="aiReviewContent" />
  </ListWrapper>
);
