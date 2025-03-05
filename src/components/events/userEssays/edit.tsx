import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const UserEssayEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="content" />
      <TextInput source="aiReviewContent" />
      <TextInput source="application" />
      <TextInput source="essay.id" />
    </SimpleForm>
  </Edit>
);
