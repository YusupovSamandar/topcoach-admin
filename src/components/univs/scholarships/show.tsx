import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
  UrlField,
} from "react-admin";
import { localesList } from "../../../constants";
import { RelationLink } from "../../others/RelationLink";
import { TABLE_NAMES } from "../../../api/Api";

export const ScholarshipShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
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
