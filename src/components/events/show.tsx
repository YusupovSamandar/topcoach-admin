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
      <ManyToOneList source="essays" resource={TABLE_NAMES.Essays}>
        <TextField source="id" />
        <DateField source="createdAt" />
        <DateField source="updatedAt" />
        <TextField source="deletedAt" />
        <TextField source="title" />
        <NumberField source="maxWordLimit" />
        <TextField source="userEssays" />
      </ManyToOneList>
      <TextField source="form.id" />
      <ManyToOneList source="applications" resource={TABLE_NAMES.Applications}>
        <TextField source="fullName" />
        <TextField source="primaryPhoneNumber" />
        <TextField source="email" />
      </ManyToOneList>
    </SimpleShowLayout>
  </Show>
);
