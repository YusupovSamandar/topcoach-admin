import {
  ArrayInput,
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
  useRecordContext,
} from "react-admin";

export const UnivEdit = () => {
  const record = useRecordContext();
  console.log("recordEdit", record);
  return (
    <Edit>
      {" "}
      <SimpleForm>
        {" "}
        <TextInput source="id" readOnly />{" "}
        <DateInput source="createdAt" readOnly />{" "}
        <DateInput source="updatedAt" readOnly />{" "}
        <TextInput source="deletedAt" readOnly /> <TextInput source="name" />{" "}
        <TextInput source="description" /> <TextInput source="summary" />{" "}
        <TextInput source="notes" /> <NumberInput source="establishedIn" />{" "}
        <ArrayInput source="applicationFees">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" readOnly />
            <DateInput source="updatedAt" readOnly />
            <TextInput source="deletedAt" readOnly />
            <NumberInput source="fee" />
            <TextInput source="notes" />
            <TextInput source="currency.id" readOnly />
          </SimpleFormIterator>
        </ArrayInput>{" "}
        <ArrayInput source="rankings">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" readOnly />
            <DateInput source="updatedAt" readOnly />
            <TextInput source="deletedAt" readOnly />
            <TextInput source="type" />
            <NumberInput source="rank" />
          </SimpleFormIterator>
        </ArrayInput>{" "}
        <TextInput source="acceptanceRates" />{" "}
        <ArrayInput source="universityTypes">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" readOnly />
            <DateInput source="updatedAt" readOnly />
            <TextInput source="deletedAt" readOnly />
            <TextInput source="name" />
            <TextInput source="notes" />
          </SimpleFormIterator>
        </ArrayInput>{" "}
        <TextInput source="links" /> <TextInput source="degrees" />{" "}
        <TextInput source="majors" /> <TextInput source="media" />{" "}
        <TextInput source="requiredExams" /> <TextInput source="scholarships" />{" "}
        <TextInput source="deadlines" /> <TextInput source="location.id" />{" "}
        <TextInput source="contacts.website" />
        {/* <ContactDetails /> */}
        {/* <TextInput source="contacts.id" /> <TextInput source="users" />{" "} */}
      </SimpleForm>{" "}
    </Edit>
  );
};
