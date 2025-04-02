import {
  DateField,
  EmailField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";
import { ManyToOneList } from "../../others/ManyToOneList";
import { TABLE_NAMES } from "../../../api/Api";
export const ApplicationShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" /> <DateField source="createdAt" />
      <DateField source="updatedAt" /> <TextField source="deletedAt" />
      <TextField source="fullName" /> <TextField source="primaryPhoneNumber" />
      <TextField source="secondaryPhoneNumber" />
      <DateField source="birthDate" /> <EmailField source="email" />
      <TextField source="status" />
      <ManyToOneList source="useressays" resource={TABLE_NAMES.UserEssays}>
        <TextField source="id" />
      </ManyToOneList>
      <ManyToOneList
        source="additionalFormResponses"
        resource={TABLE_NAMES.AdditionalEventFormsResponses}
      >
        <TextField source="id" />
        <TextField source="value" />
        <TextField source="multipleValues" />
      </ManyToOneList>
    </SimpleShowLayout>
  </Show>
);
