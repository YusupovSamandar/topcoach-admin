import { NumberField, Show, SimpleShowLayout, TextField } from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { RelationLink } from "../../others/RelationLink";

export const RankingShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="type" />
      <RelationLink
        source="university"
        sourceLabel="name.en"
        resource={TABLE_NAMES.Universities}
      />
      <NumberField source="rank" />
    </SimpleShowLayout>
  </Show>
);
