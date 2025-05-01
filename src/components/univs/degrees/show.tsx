import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import { ManyToOneList } from "../../others/ManyToOneList";

export const DegreeShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TranslatableFields locales={localesList} groupKey="notes">
        <TextField source="name" />
        <TextField source="description" />
      </TranslatableFields>
      <ManyToOneList source="universities" resource={TABLE_NAMES.Universities}>
        <TextField source="name.en" />
      </ManyToOneList>
    </SimpleShowLayout>
  </Show>
);
