import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";
import { ResourceNames } from "../../constants";
import { RelationLink } from "../others/RelationLink";

export const ApplicationFeeShow = () => {
  return (
    <Show>
      {" "}
      <SimpleShowLayout>
        {" "}
        <TextField source="id" /> <DateField source="createdAt" />{" "}
        <DateField source="updatedAt" /> <TextField source="deletedAt" />{" "}
        <NumberField source="fee" /> <TextField source="notes" />{" "}
        <TextField source="currency.name" />
        <RelationLink
          sourceLabel={"name"}
          resource={ResourceNames.universities}
          source={"university"}
        />
      </SimpleShowLayout>{" "}
    </Show>
  );
};
