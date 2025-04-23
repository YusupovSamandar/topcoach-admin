import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { localesList } from "../../../constants";
import { OneToOneField } from "../../others/OneToOneField";
import { TABLE_NAMES } from "../../../api/Api";
import { ManyToOneList } from "../../others/ManyToOneList";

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
        <DateField source="createdAt" />
        <DateField source="updatedAt" />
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
