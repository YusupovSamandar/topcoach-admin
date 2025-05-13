import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const ExtraFormResponseEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <DateInput source="deletedAt" />
      <TextInput source="value" multiline maxRows={3} />
      <TextInput source="multipleValues" />
      <TextInput source="application.id" />
      <TextInput source="additionalEventForm.id" />
    </SimpleForm>
  </Edit>
);
