import {
  BooleanField,
  SelectField,
  Show,
  SimpleShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { ResourceNames } from "../../../constants";
import { ProfileRoleSelect } from "../constants";

export const ProfileShow = () => {
  const dataId = useGetRecordId();
  const { data, isPending, error } = useGetOne(ResourceNames.profiles, {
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
      </SimpleShowLayout>
    </Show>
  );
};
