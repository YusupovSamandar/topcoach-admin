import {
  ArrayField,
  ChipField,
  NumberField,
  SingleFieldList,
  TextField,
} from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const EssayList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="title" />
    <NumberField source="maxWordLimit" />
    <ArrayField source="userEssays">
      <SingleFieldList>
        <ChipField source="id" />
      </SingleFieldList>
    </ArrayField>
  </ListWrapper>
);
