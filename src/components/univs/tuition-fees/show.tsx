import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { localesList } from "../../../constants";
import { RelationLink } from "../../others/RelationLink";
import { TABLE_NAMES } from "../../../api/Api";

export const TuitionFeeShow = () => (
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
      <RelationLink
        source="currency"
        sourceLabel="name"
        resource={TABLE_NAMES.Currencies}
      />
      <RelationLink
        source="university"
        sourceLabel="name.en"
        resource={TABLE_NAMES.Universities}
      />
    </SimpleShowLayout>
  </Show>
);
