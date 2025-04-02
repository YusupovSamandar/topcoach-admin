import {
  BooleanField,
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
        <ManyToOneList source="media" resource={TABLE_NAMES.Media}>
          <ImageField source="url" />
          <SelectField source="type" choices={MediaTypeSelect} />
          <TextField source="tags" />
        </ManyToOneList>
      </SimpleShowLayout>
    </Show>
  );
};
