import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";

export const ExtraFormResponseEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" />
      <DateInput source="createdAt" />
      <DateInput source="updatedAt" />
      <TextInput source="deletedAt" />
      <TextInput source="value" />
      <TextInput source="multipleValues" />
      <TextInput source="application.id" />
      <TextInput source="additionalEventForm.id" />
    </SimpleForm>
  </Edit>
);
