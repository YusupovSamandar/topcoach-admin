import { Show, SimpleShowLayout, TextField } from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { RelationLink } from "../../others/RelationLink";
export const ReportShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" /> <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" /> <TextField source="deletedAt" />
      <TextField source="comment" /> <TextField source="reasons" />
      <RelationLink
        source="reporter"
        sourceLabel="email"
        resource={TABLE_NAMES.Users}
      />
      <RelationLink
        source="subject"
        sourceLabel="email"
        resource={TABLE_NAMES.Users}
      />
    </SimpleShowLayout>
  </Show>
);
