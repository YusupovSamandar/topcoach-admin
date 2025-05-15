import {
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import { RelationLink } from "../../others/RelationLink";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const AcceptanceRateShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateFieldFormatted source="createdAt" />
        <DateFieldFormatted source="updatedAt" />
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
