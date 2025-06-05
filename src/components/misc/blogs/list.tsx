import { DateField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const BlogList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <TextField source="title.en" />
    <TextField source="author" />
    <TextField source="subtitle.en" />
    <DateField source="publishedDate" />
  </ListWrapper>
);
