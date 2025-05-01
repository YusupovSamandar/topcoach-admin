import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
} from "react-admin";
import { localesList } from "../../constants";
import { ManyToOneList } from "../others/ManyToOneList";
import { TABLE_NAMES } from "../../api/Api";

export const EventShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TranslatableFields locales={localesList} groupKey="translatableFields">
        <TextField source="title" />
        <TextField source="summary" />
      </TranslatableFields>
      <DateField source="startDate" />
      <DateField source="endDate" />
      <DateField source="deadline" />
      <NumberField source="price" />
      <DateField source="applicationStartDate" />
      <TextField source="form.id" />
      <ManyToOneList source="forms" resource={TABLE_NAMES.EventForms}>
        <TextField source="id" />
        <TextField source="type" />
      </ManyToOneList>
    </SimpleShowLayout>
  </Show>
);
