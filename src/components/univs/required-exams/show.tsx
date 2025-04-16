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

export const RequiredExamShow = () => {
  const examId = useGetRecordId();
  const {
    data: exam,
    isPending,
    error,
  } = useGetOne(TABLE_NAMES.RequiredExams, { id: examId as string });
  if (isPending || error) return null;
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateField source="createdAt" />
        <DateField source="updatedAt" />
        <TextField source="deletedAt" />
        <TextField source="name" />
        <TranslatableFields locales={localesList} groupKey="notes">
          <TextField source="description" />
        </TranslatableFields>
        <OneToOneField
          resource={TABLE_NAMES.Certifications}
          data={exam.certification}
          label="Certificates"
        >
          <TextField source="id" />
          <TextField source="name" />
        </OneToOneField>
      </SimpleShowLayout>
    </Show>
  );
};
