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
  <Edit>
    <SimpleForm>
      <TextInput source="title" />
      <SelectInput source="status" choices={MentorStatusSelect} />
      <SelectInput source="level" choices={MentorLevelSelect} />
      <BooleanInput source="force" label={"Static Level"} />
      <TextInput source="summary" />
      <TextInput source="university" />
      <TextInput source="major" />
      <TextInput source="initialSessions" />
      <TextArrayInput source="languages" />
      <TextInput source="mentorshipValue" />
      <TextInput source="mentoringExperience" />
      <TextInput source="background" />
      <DateInput source="universityStartDate" />
      <DateInput source="universityEndDate" />
    </SimpleForm>
  </Edit>
);
