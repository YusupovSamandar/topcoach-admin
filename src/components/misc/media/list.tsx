import { ImageField, SelectField, TextField, UrlField } from "react-admin";
import { MediaTypeSelect } from "../../users/constants";
import { ListWrapper } from "../../others/ListWrapper";
import { MediaSchema } from "../../../api/Api";
import { ResourceFilterType } from "../../../configs/types";

const resourceFilters: ResourceFilterType<MediaSchema> = {
  id: <TextField source="id" label="ID" />,
  url: <TextField source="url" label="URL" />,
};

export const MediaList = () => (
  <ListWrapper filters={resourceFilters}>
    <SelectField source="type" choices={MediaTypeSelect} />
    <ImageField source="url" />
    <TextField source="tags" />
    <UrlField source="url" />
  </ListWrapper>
);
