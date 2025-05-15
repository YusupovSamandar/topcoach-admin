import {
  Show,
  SimpleShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { OneToOneField } from "../../others/OneToOneField";

export const ExtraFormResponseShow = () => {
  const additionalFormId = useGetRecordId();
  const {
    data: data,
    isPending,
    error,
  } = useGetOne(TABLE_NAMES.AdditionalEventFormsResponses, {
    id: additionalFormId as string,
  });
  if (isPending || error) return null;
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateFieldFormatted source="createdAt" />
        <DateFieldFormatted source="updatedAt" />
        <TextField source="deletedAt" />
        <TextField source="value" />
        <TextField source="multipleValues" />
        <OneToOneField
          data={data.application}
          resource={TABLE_NAMES.Applications}
          label="Application"
        >
          <TextField source="id" />
          <TextField source="fullName" />
        </OneToOneField>
        <OneToOneField
          data={data.additionalEventForm}
          resource={TABLE_NAMES.AdditionalEventForms}
          label="Additional Event Form"
        >
          <TextField source="id" />
          <TextField source="label.en" />
        </OneToOneField>
      </SimpleShowLayout>
    </Show>
  );
};
