import { SelectField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { MentorLevelSelect, MentorStatusSelect } from "../constants";
import { TextFieldLimited } from "../../others/fields/TextFieldLimited";

export const MentorList = () => (
  <ListWrapper>
    <TextField source="id" />
    <TextField source="title" />
    <SelectField source="level" choices={MentorLevelSelect} />
    <SelectField source="status" choices={MentorStatusSelect} />
    {/* <TextField source="languages" /> */}
    <TextFieldLimited source="summary" />
    <TextField source="university" />
    {/* <TextField source="major" /> */}
    {/* <TextFieldLimited source="mentorshipValue" /> */}
    {/* <TextFieldLimited source="mentoringExperience" /> */}
    {/* <TextFieldLimited source="background" /> */}
    {/* <DateFieldFormatted source="universityStartDate" /> */}
    {/* <DateFieldFormatted source="universityEndDate" /> */}
  </ListWrapper>
);
