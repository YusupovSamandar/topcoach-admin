import { DateInput, Edit, SimpleForm, TextInput } from "react-admin";
export const ReportEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" /> <DateInput source="createdAt" />{" "}
      <DateInput source="updatedAt" /> <TextInput source="deletedAt" />{" "}
      <TextInput source="comment" /> <TextInput source="reasons" />{" "}
      <TextInput source="reporter.id" /> <TextInput source="subject.id" />{" "}
    </SimpleForm>{" "}
  </Edit>
);
