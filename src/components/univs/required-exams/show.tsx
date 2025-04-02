import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { localesList } from "../../../constants";

export const RequiredExamShow = () => (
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
      <TextField source="certification.id" />
    </SimpleShowLayout>
  </Show>
);
