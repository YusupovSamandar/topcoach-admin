import {
  ArrayField,
  Datagrid,
  DateField,
  EmailField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";
export const ApplicationShow = () => (
  <Show>
    {" "}
    <SimpleShowLayout>
      {" "}
      <TextField source="id" /> <DateField source="createdAt" />{" "}
      <DateField source="updatedAt" /> <TextField source="deletedAt" />{" "}
      <TextField source="fullName" /> <TextField source="primaryPhoneNumber" />{" "}
      <TextField source="secondaryPhoneNumber" />{" "}
      <DateField source="birthDate" /> <EmailField source="email" />{" "}
      <TextField source="status" /> <TextField source="essays" />{" "}
      <ArrayField source="additionalFormResponses">
        <Datagrid>
          <TextField source="id" />
          <DateField source="createdAt" />
          <DateField source="updatedAt" />
          <TextField source="deletedAt" />
          <TextField source="value" />
          <TextField source="multipleValues" />
        </Datagrid>
      </ArrayField>{" "}
    </SimpleShowLayout>{" "}
  </Show>
);
