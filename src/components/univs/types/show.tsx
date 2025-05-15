import {
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { ManyToOneList } from "../../others/ManyToOneList";

export const UnivTypeShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateFieldFormatted source="createdAt" />
        <DateFieldFormatted source="updatedAt" />
        <TextField source="deletedAt" />
        <TranslatableFields locales={localesList} groupKey="names">
          <TextField source="name" />
          <TextField source="notes" />
        </TranslatableFields>
        <ManyToOneList
          source="universities"
          resource={TABLE_NAMES.Universities}
        >
          <TextField source="name.en" />
        </ManyToOneList>
      </SimpleShowLayout>
    </Show>
  );
};
