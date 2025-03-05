import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const TokenList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="refreshToken" />
    <TextField source="googleAccess" />
    <TextField source="googleRefresh" />
  </ListWrapper>
);
