import {
  FunctionField,
  ImageField,
  SelectField,
  SelectInput,
  TextField,
  TextInput,
  UrlField,
} from "react-admin";
import { MediaSchema } from "../../../api/Api";
import { ResourceFilterType } from "../../../configs/types";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { ListWrapper } from "../../others/ListWrapper";
import { MediaTagsSelect, MediaTypeSelect } from "../../users/constants";

const resourceFilters: ResourceFilterType<MediaSchema> = {
  id: <TextInput source="id" label="ID" />,
  url: <TextInput source="url" label="URL" />,
  tags: <SelectInput source="tags" label="Tags" choices={MediaTagsSelect} />,
};

export const MediaList = () => (
  <ListWrapper noCreate filters={resourceFilters}>
    <SelectField source="type" choices={MediaTypeSelect} />
    <FunctionField
      label="Preview"
      source="media"
      render={(record: any) => {
        if (record.type === "video")
          return (
            <video
              src={`${record.url}`}
              style={{ maxWidth: "100%", maxHeight: "300px" }}
            />
          );
        else return <ImageField source="url" />;
      }}
    />
    <TextField source="tags" />
    <UrlField source="url" />
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <DateFieldFormatted source="deletedAt" />
  </ListWrapper>
);
