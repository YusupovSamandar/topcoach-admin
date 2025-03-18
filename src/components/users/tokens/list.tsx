import { TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const TokenList = () => (
  <ListWrapper>
    <TextField source="refreshToken" />
    <TextField source="googleAccess" />
    <TextField source="googleRefresh" />
  </ListWrapper>
);
