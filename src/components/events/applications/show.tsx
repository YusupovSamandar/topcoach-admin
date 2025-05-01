import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { ManyToOneList } from "../../others/ManyToOneList";
import { TABLE_NAMES } from "../../../api/Api";
import { OneToOneField } from "../../others/OneToOneField";
export const ApplicationShow = () => {
  const applcId = useGetRecordId();
  const {
    data: data,
    isPending,
    error,
  } = useGetOne(TABLE_NAMES.Applications, {
    id: applcId as string,
  });
  if (isPending || error) return null;
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateField source="createdAt" />
        <DateField source="updatedAt" />
        <TextField source="deletedAt" />
        <TextField source="fullName" />
        <TextField source="country" />
        <TextField source="email" />
        <TextField source="emergencyContact" />
        <DateField source="birthDate" />
        <TextField source="jshshir" />
        <TextField source="parentEmail" />
        <TextField source="parentFullName" />
        <TextField source="parentPhoneNumber" />
        <TextField source="passportIssuingAuthority" />
        <TextField source="passportNumber" />
        <TextField source="region" />
        <TextField source="status" />
        <OneToOneField
          data={data.eventForm}
          resource={TABLE_NAMES.EventForms}
          label="Event Form"
        >
          <TextField source="id" />
          <TextField source="type" />
        </OneToOneField>
        <OneToOneField
          data={data.user}
          resource={TABLE_NAMES.Users}
          label="User"
        >
          <TextField source="id" />
          <TextField source="email" />
        </OneToOneField>
        <ManyToOneList source="useressays" resource={TABLE_NAMES.UserEssays}>
          <TextField source="id" />
        </ManyToOneList>
        <ManyToOneList
          source="additionalFormResponses"
          resource={TABLE_NAMES.AdditionalEventFormsResponses}
        >
          <TextField source="additionalEventForm.label.en" label="Question" />
          <TextField source="value" label="Response" />
          <TextField source="multipleValues" />
        </ManyToOneList>
      </SimpleShowLayout>
    </Show>
  );
};
