import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { localesList } from "../../../constants";

export const AcceptanceRateShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <NumberField source="rate" />
      <TranslatableFields locales={localesList} groupKey="notes">
        <TextField source="notes" />
      </TranslatableFields>
    </SimpleShowLayout>
  </Show>
);
