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
import { OneToOneField } from "../../others/OneToOneField";
import { Box, Chip } from "@mui/material";

export const MentorShow = () => {
  const dataId = useGetRecordId();
  const { data, isPending, error } = useGetOne(TABLE_NAMES.MentorProfiles, {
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
        <TextField source="initialSessions" />
        <SelectField source="level" choices={MentorLevelSelect} />
        {/* Display languages as chips */}
        {data.languages && Array.isArray(data.languages) && (
          <Box
            label="language" // IDK how this is working. DUMB
            display="flex"
            flexWrap="wrap"
            gap={1}
            sx={{ mt: 1 }}
            {...({} as any)}
          >
            {data.languages.map((lang: string, index: number) => (
              <Chip key={index} label={lang} variant="outlined" />
            ))}
          </Box>
        )}
        <TextField source="mentorshipValue" />
        <TextField source="mentoringExperience" />
        <TextField source="background" />
        <SelectField source="status" choices={MentorStatusSelect} />
        <DateField source="universityStartDate" />
        <DateField source="universityEndDate" />
        <OneToOneField
          data={data.user}
          resource={TABLE_NAMES.Users}
          label="User"
        >
          <TextField source="id" />
          <TextField source="email" />
        </OneToOneField>
      </SimpleShowLayout>
    </Show>
  );
};
