import {
  BooleanField,
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";

export const ProfileShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="name" />
      <TextField source="role" />
      <TextField source="overallRating" />
      <BooleanField source="profileComplete" />
      <TextField source="contacts" />
      <TextField source="location" />
      <TextField source="media" />
    </SimpleShowLayout>
  </Show>
);
