import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const UserEssayEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <TextInput source="content" />
      <TextInput source="aiReviewContent" />
      {/* <TextInput source="application" /> */}
      {/* <TextInput source="essay.id" /> */}
    </SimpleForm>
  </Edit>
);
