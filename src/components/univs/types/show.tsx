import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { localesList } from "../../../constants";
import { ManyToOneList } from "../../others/ManyToOneList";
import { TABLE_NAMES } from "../../../api/Api";

export const UnivTypeShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateField source="createdAt" />
        <DateField source="updatedAt" />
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
