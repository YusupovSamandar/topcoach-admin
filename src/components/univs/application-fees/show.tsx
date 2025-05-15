import {
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { RelationLink } from "../../others/RelationLink";

export const ApplicationFeeShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <TextField source="deletedAt" />
      <NumberField source="fee" />
      <TranslatableFields locales={localesList} groupKey="notes">
        <TextField source="notes" />
      </TranslatableFields>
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
