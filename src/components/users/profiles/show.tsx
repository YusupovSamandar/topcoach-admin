import {
  BooleanField,
  FunctionField,
  ImageField,
  SelectField,
  Show,
  SimpleShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { ManyToOneList } from "../../others/ManyToOneList";
import { MediaTypeSelect, ProfileRoleSelect } from "../constants";
import { TABLE_NAMES } from "../../../api/Api";
import { OneToOneField } from "../../others/OneToOneField";

export const ProfileShow = () => {
  const dataId = useGetRecordId();
  const { data, isPending, error } = useGetOne(TABLE_NAMES.Profiles, {
    id: dataId as string,
  });
  if (isPending || error) return null;

  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="name" />
        <SelectField source="role" choices={ProfileRoleSelect} />
        <TextField source="overallRating" />
        <BooleanField source="profileComplete" />
        <OneToOneField
          data={data.user}
          resource={TABLE_NAMES.Users}
          label="User"
        >
          <TextField source="id" />
          <TextField source="email" />
        </OneToOneField>
        <OneToOneField
          data={data.contacts}
          resource={TABLE_NAMES.Contacts}
          label="Contacts"
        >
          <TextField source="id" />
        </OneToOneField>
        <OneToOneField
          data={data.location}
          resource={TABLE_NAMES.Locations}
          label="Location"
        >
          <TextField source="id" />
          <TextField source="address" />
        </OneToOneField>
        <ManyToOneList source="media" resource={TABLE_NAMES.Media}>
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
          <SelectField source="type" choices={MediaTypeSelect} />
          <TextField source="tags" />
        </ManyToOneList>
      </SimpleShowLayout>
    </Show>
  );
};
