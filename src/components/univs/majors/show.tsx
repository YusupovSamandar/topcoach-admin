import {
  DateField,
  SelectField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { localesList } from "../../../constants";
import { MajorTypeSelect } from "../../users/constants";
import { ManyToOneList } from "../../others/ManyToOneList";
import { TABLE_NAMES } from "../../../api/Api";

export const MajorShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <SelectField source="type" choices={MajorTypeSelect} />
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
