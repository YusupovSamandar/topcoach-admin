import {
  Show,
  SimpleShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { OneToOneField } from "../../others/OneToOneField";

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
        <DateFieldFormatted source="createdAt" />
        <DateFieldFormatted source="updatedAt" />
        <TextField source="deletedAt" />
        <TextField source="content" />
        <TextField source="aiReviewContent" />
        <OneToOneField
          resource={TABLE_NAMES.Applications}
          data={userEssays.application}
          label="Application"
        >
          <TextField source="id" />
          <TextField source="fullName" />
        </OneToOneField>
        <OneToOneField
          resource={TABLE_NAMES.Essays}
          data={userEssays.essay}
          label="Essay"
        >
          <TextField source="id" />
          <TextField source="title" />
        </OneToOneField>
      </SimpleShowLayout>
    </Show>
  );
};
