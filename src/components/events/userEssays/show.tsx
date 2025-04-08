import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { OneToOneField } from "../../others/OneToOneField";
import { TABLE_NAMES } from "../../../api/Api";

export const UserEssayShow = () => {
  const userEssayid = useGetRecordId();
  const {
    data: userEssays,
    isPending,
    error,
  } = useGetOne(TABLE_NAMES.UserEssays, { id: userEssayid as string });
  if (isPending || error) return null;
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateField source="createdAt" />
        <DateField source="updatedAt" />
        <TextField source="deletedAt" />
        <TextField source="content" />
        <TextField source="aiReviewContent" />
        <OneToOneField
          resource={TABLE_NAMES.Applications}
          data={userEssays.application}
          label="Applications"
        >
          <TextField source="id" />
          <TextField source="fullName" />
        </OneToOneField>
        <OneToOneField
          resource={TABLE_NAMES.Essays}
          data={userEssays.essay}
          label="Essays"
        >
          <TextField source="id" />
          <TextField source="title" />
        </OneToOneField>
      </SimpleShowLayout>
    </Show>
  );
};
