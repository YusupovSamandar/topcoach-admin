import { Show, SimpleShowLayout, TextField } from "react-admin";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const SessionCancelShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="reason" />
    </SimpleShowLayout>
  </Show>
);
