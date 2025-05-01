import { DateField, Show, SimpleShowLayout, TextField } from "react-admin";
import { RelationLink } from "../../others/RelationLink";
import { TABLE_NAMES } from "../../../api/Api";
export const ReportShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" /> <DateField source="createdAt" />
      <DateField source="updatedAt" /> <TextField source="deletedAt" />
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
