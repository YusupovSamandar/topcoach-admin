import {
  Datagrid,
  ImageField,
  List,
  SelectField,
  TextField,
  UrlField,
} from "react-admin";
import { MediaTypeSelect } from "../../users/constants";

export const MediaList = () => (
  <List>
    <Datagrid>
      <SelectField source="type" choices={MediaTypeSelect} />
      <ImageField source="url" />
      <TextField source="tags" />
      <UrlField source="url" />
    </Datagrid>
  </List>
);
