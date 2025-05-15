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
export const LocationShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" /> <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" /> <TextField source="deletedAt" />
      <TranslatableFields locales={localesList} groupKey="translatableFields">
        <TextField source="address" /> <TextField source="region" />
        <TextField source="country" />
      </TranslatableFields>
      <TextField source="zipcode" />
      <TextField source="continent" /> <TextField source="coordinates" />
      <UrlField source="url" />
      <RelationLink
        source="university"
        sourceLabel="name.en"
        resource={TABLE_NAMES.Universities}
      />
      <RelationLink
        source="profile"
        sourceLabel="name"
        resource={TABLE_NAMES.Profiles}
      />
      <RelationLink
        source="event"
        sourceLabel="title.en"
        resource={TABLE_NAMES.Events}
      />
    </SimpleShowLayout>
  </Show>
);
