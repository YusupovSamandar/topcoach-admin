import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const MentorEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="title" />
      <TextInput source="summary" />
      <TextInput source="university" />
      <TextInput source="major" />
      <TextInput source="languages" />
      <TextInput source="mentorshipValue" />
      <TextInput source="mentoringExperience" />
      <TextInput source="background" />
      <TextInput source="status" />
      <DateInput source="universityStartDate" />
      <DateInput source="universityEndDate" />
      <TextInput source="selectedUniversities" />
      <TextInput source="user.id" />
    </SimpleForm>
  </Edit>
);
