import { NumberField, Show, SimpleShowLayout, TextField } from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { ManyToOneList } from "../../others/ManyToOneList";
import { DateFieldFormatted } from "../../others/fields/DateField";
export const EssayShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" /> <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" /> <TextField source="deletedAt" />
      <TextField source="title" /> <NumberField source="maxWordLimit" />
      <ManyToOneList source="userEssays" resource={TABLE_NAMES.UserEssays}>
        <TextField source="id" />
      </ManyToOneList>
    </SimpleShowLayout>
  </Show>
);
