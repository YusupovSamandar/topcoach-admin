import {
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import { ManyToOneList } from "../../others/ManyToOneList";
import { OneToOneField } from "../../others/OneToOneField";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const ExtraFormShow = () => {
  const additionalFormId = useGetRecordId();
  const {
    data: addForm,
    isPending,
    error,
  } = useGetOne(TABLE_NAMES.AdditionalEventForms, {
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
        <TranslatableFields locales={localesList} groupKey="translatableFields">
          <TextField source="label" />
        </TranslatableFields>
        <TextField source="inputType" />
        <TextField source="options" />
        <OneToOneField
          resource={TABLE_NAMES.EventForms}
          data={addForm.eventForm}
          label="Event Form"
        >
          <TextField source="id" />
          <TextField source="type" />
        </OneToOneField>
        <ManyToOneList
          source="responses"
          resource={TABLE_NAMES.AdditionalEventFormsResponses}
        >
          <TextField source="id" />
          <TextField source="value" />
        </ManyToOneList>
      </SimpleShowLayout>
    </Show>
  );
};
