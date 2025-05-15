import { NumberField, Show, SimpleShowLayout, TextField } from "react-admin";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const CertificationShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="name" />
      <NumberField source="max" />
    </SimpleShowLayout>
  </Show>
);
