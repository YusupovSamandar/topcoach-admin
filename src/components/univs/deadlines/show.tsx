import {
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { RelationLink } from "../../others/RelationLink";

export const DeadlineShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <TextField source="deletedAt" />
      <DateFieldFormatted showTime source="date" />
      <TranslatableFields locales={localesList} groupKey="notes">
        <TextField source="name" />
      </TranslatableFields>
      <RelationLink
        source="university"
        sourceLabel="name.en"
        resource={TABLE_NAMES.Universities}
      />
    </SimpleShowLayout>
  </Show>
);
