import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import { RelationLink } from "../../others/RelationLink";

export const AcceptanceRateShow = () => {
  return (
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
        <RelationLink
          source="university"
          sourceLabel="name.en"
          resource={TABLE_NAMES.Universities}
        />
      </SimpleShowLayout>
    </Show>
  );
};
