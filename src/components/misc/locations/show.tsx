import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  TranslatableFields,
  UrlField,
} from "react-admin";
import { localesList } from "../../../constants";
export const LocationShow = () => (
  <Show>
    {" "}
    <SimpleShowLayout>
      {" "}
      <TextField source="id" /> <DateField source="createdAt" />{" "}
      <DateField source="updatedAt" /> <TextField source="deletedAt" />{" "}
      <TranslatableFields locales={localesList} groupKey="translatableFields">
        <TextField source="address" /> <TextField source="region" />
        <TextField source="country" />
      </TranslatableFields>
      <TextField source="zipcode" />
      <TextField source="continent" /> <TextField source="coordinates" />{" "}
      <UrlField source="url" />{" "}
    </SimpleShowLayout>{" "}
  </Show>
);
