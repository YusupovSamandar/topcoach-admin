import {
  FunctionField,
  ImageField,
  SelectField,
  Show,
  SimpleShowLayout,
  TextField,
  UrlField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { MediaTypeSelect } from "../../users/constants";
import { OneToOneField } from "../../others/OneToOneField";
import { TABLE_NAMES } from "../../../api/Api";
export const MediaShow = () => {
  const mediaId = useGetRecordId();
  const {
    data: media,
    isPending,
    error,
  } = useGetOne(TABLE_NAMES.Media, { id: mediaId as string });
  if (isPending || error) return null;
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
        <OneToOneField
          data={media.userProfile}
          resource={TABLE_NAMES.Profiles}
          label="User"
        >
          <TextField source="id" />
        </OneToOneField>
        <OneToOneField
          data={media.university}
          resource={TABLE_NAMES.Universities}
          label="University"
        >
          <TextField source="id" />
        </OneToOneField>
        <OneToOneField
          data={media.session}
          resource={TABLE_NAMES.Sessions}
          label="Session"
        >
          <TextField source="id" />
        </OneToOneField>
        <OneToOneField
          data={media.blog}
          resource={TABLE_NAMES.Blogs}
          label="Blog"
        >
          <TextField source="id" />
        </OneToOneField>
      </SimpleShowLayout>
    </Show>
  );
};
