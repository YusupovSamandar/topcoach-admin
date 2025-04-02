import { DateField, Show, SimpleShowLayout, TextField } from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { ManyToOneList } from "../../others/ManyToOneList";
export const EventFormShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" /> <DateField source="createdAt" />
      <DateField source="updatedAt" /> <TextField source="deletedAt" />
      <ManyToOneList
        source="additionalForms"
        resource={TABLE_NAMES.AdditionalEventForms}
      >
        <TextField source="id" />
        <TextField source="label" />
        <TextField source="inputType" />
        <TextField source="options" />
      </ManyToOneList>
    </SimpleShowLayout>
  </Show>
);
