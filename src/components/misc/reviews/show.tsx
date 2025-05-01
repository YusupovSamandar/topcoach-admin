import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";
import { RelationLink } from "../../others/RelationLink";
import { TABLE_NAMES } from "../../../api/Api";
export const ReviewShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" /> <DateField source="createdAt" />
      <DateField source="updatedAt" /> <TextField source="deletedAt" />
      <NumberField source="rating" /> <TextField source="summary" />
      <RelationLink
        source="reviewee"
        sourceLabel="email"
        resource={TABLE_NAMES.Users}
      />
      <RelationLink
        source="reviewer"
        sourceLabel="email"
        resource={TABLE_NAMES.Users}
      />
    </SimpleShowLayout>
  </Show>
);
