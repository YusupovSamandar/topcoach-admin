import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const SocialList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="instagram" />
    <TextField source="facebook" />
    <TextField source="twitter" />
    <TextField source="whatsapp" />
    <TextField source="telegram" />
  </ListWrapper>
);
