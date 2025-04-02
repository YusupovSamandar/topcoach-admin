import {
  ArrayInput,
  DateInput,
  Edit,
  ImageField,
  ImageInput,
  NumberInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
} from "react-admin";

export const UnivEdit = () => {
  return (
    <Edit>
      <SimpleForm>
        <TextInput source="id" readOnly />
        {/* <RichTextInput source="content" /> */}
        <DateInput source="createdAt" readOnly />
        <DateInput source="updatedAt" readOnly />
        <TextInput source="deletedAt" readOnly /> <TextInput source="name" />
        <TextInput source="description" />{" "}
        <TextInput source="summary" type="textarea" />
        <TextInput source="notes" /> <TextInput source="establishedIn" />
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
        </ArrayInput>
        <ArrayInput source="rankings">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" readOnly />
            <DateInput source="updatedAt" readOnly />
            <TextInput source="deletedAt" readOnly />
            <TextInput source="type" />
            <NumberInput source="rank" />
          </SimpleFormIterator>
        </ArrayInput>
        <TextInput source="acceptanceRates" />
        <ArrayInput source="universityTypes">
          <SimpleFormIterator>
            <TextInput source="id" />
            <DateInput source="createdAt" readOnly />
            <DateInput source="updatedAt" readOnly />
            <TextInput source="deletedAt" readOnly />
            <TextInput source="name" />
            <TextInput source="notes" />
          </SimpleFormIterator>
        </ArrayInput>
        <TextInput source="links" /> <TextInput source="degrees" />
        <TextInput source="majors" /> <TextInput source="media" />
        <TextInput source="requiredExams" /> <TextInput source="scholarships" />
        <TextInput source="deadlines" /> <TextInput source="location.id" />
        <TextInput source="contacts.website" />
        {/* <ContactDetails /> */}
        {/* <TextInput source="contacts.id" /> <TextInput source="users" /> */}
        <ImageInput
          source="picture"
          label="University picture"
          accept={{ "image/*": [".png", ".jpg", ".jpeg", ".gif"] }}
        >
          <ImageField source="src" title="title" />
        </ImageInput>
      </SimpleForm>
    </Edit>
  );
};
