import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { localesList } from "../../../constants";

export const DegreeShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TranslatableFields locales={localesList} groupKey="notes">
        <TextField source="name" />
        <TextField source="description" />
      </TranslatableFields>
    </SimpleShowLayout>
  </Show>
);
