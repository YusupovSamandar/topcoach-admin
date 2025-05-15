import { NumberField, Show, SimpleShowLayout, TextField } from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { RelationLink } from "../../others/RelationLink";
export const ReviewShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" /> <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" /> <TextField source="deletedAt" />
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
