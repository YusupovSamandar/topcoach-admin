import { DateField, Show, SimpleShowLayout, TextField } from "react-admin";

export const MentorShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="title" />
      <TextField source="summary" />
      <TextField source="university" />
      <TextField source="major" />
      <TextField source="languages" />
      <TextField source="mentorshipValue" />
      <TextField source="mentoringExperience" />
      <TextField source="background" />
      <TextField source="status" />
      <DateField source="universityStartDate" />
      <DateField source="universityEndDate" />
      <TextField source="selectedUniversities" />
    </SimpleShowLayout>
  </Show>
);
