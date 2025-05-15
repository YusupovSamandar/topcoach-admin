import {
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import { RelationLink } from "../../others/RelationLink";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const RequiredExamShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateFieldFormatted source="createdAt" />
        <DateFieldFormatted source="updatedAt" />
        <TextField source="deletedAt" />
        <TextField source="name" />
        <TranslatableFields locales={localesList} groupKey="notes">
          <TextField source="description" />
        </TranslatableFields>
        <RelationLink
          source="university"
          sourceLabel="name.en"
          resource={TABLE_NAMES.Universities}
        />
        <RelationLink
          source="certification"
          sourceLabel="name"
          resource={TABLE_NAMES.Certifications}
        />
      </SimpleShowLayout>
    </Show>
  );
};
