import {
  DateField,
  FunctionField,
  ImageField,
  SelectField,
  TextField,
  UrlField,
} from "react-admin";
import { MediaSchema } from "../../../api/Api";
import { ResourceFilterType } from "../../../configs/types";
import { ListWrapper } from "../../others/ListWrapper";
import { MediaTypeSelect } from "../../users/constants";

const resourceFilters: ResourceFilterType<MediaSchema> = {
  id: <TextField source="id" label="ID" />,
  url: <TextField source="url" label="URL" />,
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
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <DateField source="deletedAt" />
  </ListWrapper>
);
