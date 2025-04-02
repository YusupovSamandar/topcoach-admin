import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { ManyToOneList } from "../../others/ManyToOneList";
export const EssayShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" /> <DateField source="createdAt" />
      <DateField source="updatedAt" /> <TextField source="deletedAt" />
      <TextField source="title" /> <NumberField source="maxWordLimit" />
      <ManyToOneList source="userEssays" resource={TABLE_NAMES.UserEssays}>
        <TextField source="id" />
      </ManyToOneList>
    </SimpleShowLayout>
  </Show>
);
