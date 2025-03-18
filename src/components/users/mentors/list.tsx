import { DateField, SelectField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { MentorLevelSelect, MentorStatusSelect } from "../constants";

export const MentorList = () => (
  <ListWrapper>
    {/* <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" /> */}
    <TextField source="title" />
    <TextField source="summary" />
    <TextField source="university" />
    <TextField source="major" />
    <SelectField source="level" choices={MentorLevelSelect} />
    <TextField source="level" />
    <TextField source="languages" />
    <TextField source="mentorshipValue" />
    <TextField source="mentoringExperience" />
    <TextField source="background" />
    <SelectField source="status" choices={MentorStatusSelect} />
    <DateField source="universityStartDate" />
    <DateField source="universityEndDate" />
    {/* <TextField source="selectedUniversities" /> */}
  </ListWrapper>
);
