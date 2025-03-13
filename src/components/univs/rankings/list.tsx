import { DateField, NumberField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const RankingList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="type" />
    <NumberField source="rank" />
  </ListWrapper>
);
