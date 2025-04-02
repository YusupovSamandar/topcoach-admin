import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { localesList } from "../../../constants";

export const DeadlineShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <DateField source="date" />
      <TranslatableFields locales={localesList} groupKey="notes">
        <TextField source="name" />
      </TranslatableFields>
    </SimpleShowLayout>
  </Show>
);
