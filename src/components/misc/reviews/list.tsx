import { DateField, NumberField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const ReviewList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <NumberField source="rating" />
    <TextField source="summary" />
  </ListWrapper>
);
