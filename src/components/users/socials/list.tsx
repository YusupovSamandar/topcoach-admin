import { TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const SocialList = () => (
  <ListWrapper>
    <TextField source="instagram" />
    <TextField source="facebook" />
    <TextField source="twitter" />
    <TextField source="whatsapp" />
    <TextField source="telegram" />
  </ListWrapper>
);
