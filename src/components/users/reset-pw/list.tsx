import { TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const ResetPwList = () => (
  <ListWrapper>
    <TextField source="token" />
  </ListWrapper>
);
