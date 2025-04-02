import {
  DateField,
  SelectField,
  Show,
  SimpleShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { MentorLevelSelect, MentorStatusSelect } from "../constants";
import { TABLE_NAMES } from "../../../api/Api";

export const MentorShow = () => {
  const dataId = useGetRecordId();
  const { isPending, error } = useGetOne(TABLE_NAMES.MentorProfiles, {
    id: dataId as string,
  });
  if (isPending || error) return null;
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="title" />
        <TextField source="summary" />
        <TextField source="university" />
        <TextField source="major" />
        <SelectField source="level" choices={MentorLevelSelect} />
        <TextField source="languages" />
        <TextField source="mentorshipValue" />
        <TextField source="mentoringExperience" />
        <TextField source="background" />
        <SelectField source="status" choices={MentorStatusSelect} />
        <DateField source="universityStartDate" />
        <DateField source="universityEndDate" />
      </SimpleShowLayout>
    </Show>
  );
};
