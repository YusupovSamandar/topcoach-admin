import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { localesList } from "../../../constants";

export const ApplicationFeeShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <NumberField source="fee" />
      <TranslatableFields locales={localesList} groupKey="notes">
        <TextField source="notes" />
      </TranslatableFields>
      <TextField source="currency.id" />
    </SimpleShowLayout>
  </Show>
);
