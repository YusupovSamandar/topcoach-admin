import {
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
  UrlField,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { RelationLink } from "../../others/RelationLink";

export const ScholarshipShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="type" />
      <TranslatableFields locales={localesList} groupKey="notes">
        <TextField source="name" />
      </TranslatableFields>
      <UrlField source="url" />
      <RelationLink
        source="university"
        sourceLabel="name.en"
        resource={TABLE_NAMES.Universities}
      />
    </SimpleShowLayout>
  </Show>
);
