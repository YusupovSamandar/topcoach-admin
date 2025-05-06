import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { localesList } from "../../../constants";
import { RelationLink } from "../../others/RelationLink";
import { TABLE_NAMES } from "../../../api/Api";

export const DeadlineShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <DateField showTime source="date" />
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
