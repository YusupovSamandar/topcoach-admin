import {
  BooleanInput,
  DateInput,
  Edit,
  SelectInput,
  SimpleForm,
  TextArrayInput,
  TextInput,
} from "react-admin";
import { MentorLevelSelect, MentorStatusSelect } from "../constants";

export const MentorEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="title" />
      <SelectInput source="status" choices={MentorStatusSelect} />
      <SelectInput source="level" choices={MentorLevelSelect} />
      <BooleanInput source="force" label={"Static Level"} />
      <TextInput source="summary" multiline maxRows={4} />
      <TextInput source="university" />
      <TextInput source="major" />
      <TextInput source="initialSessions" />
      <TextArrayInput source="languages" />
      <TextInput source="mentorshipValue" multiline maxRows={4} />
      <TextInput source="mentoringExperience" multiline maxRows={6} />
      <TextInput source="background" multiline maxRows={4} />
      <DateInput source="universityStartDate" />
      <DateInput source="universityEndDate" />
    </SimpleForm>
  </Edit>
);
