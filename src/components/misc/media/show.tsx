import {
  FunctionField,
  ImageField,
  SelectField,
  Show,
  SimpleShowLayout,
  TextField,
  UrlField,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { RelationLink } from "../../others/RelationLink";
import { MediaTypeSelect } from "../../users/constants";

export const MediaShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <UrlField source="url" />
        <SelectField source="type" choices={MediaTypeSelect} />
        <TextField source="tags" />

        <FunctionField
          label="Preview"
          source="media"
          render={(record: any) => {
            if (record.type === "video")
              return (
                <video
                  controls
                  src={`${record.url}`}
                  style={{ maxWidth: "100%", maxHeight: "300px" }}
                />
              );
            else return <ImageField source="url" />;
          }}
        />
        <RelationLink
          source="userProfile"
          sourceLabel="name"
          resource={TABLE_NAMES.Profiles}
        />
        <RelationLink
          source="university"
          sourceLabel="name.en"
          resource={TABLE_NAMES.Universities}
        />
        <RelationLink
          source="session"
          sourceLabel="type"
          resource={TABLE_NAMES.Sessions}
        />
        <RelationLink
          source="blog"
          sourceLabel="title.en"
          resource={TABLE_NAMES.Blogs}
        />
      </SimpleShowLayout>
    </Show>
  );
};
