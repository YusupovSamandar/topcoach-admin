import { TextField, UrlField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const LinkList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <DateFieldFormatted source="deletedAt" />
    <TextField source="name" />
    <UrlField source="url" />
  </ListWrapper>
);
