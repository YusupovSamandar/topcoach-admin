import {
  ArrayField,
  ChipField,
  DateField,
  NumberField,
  SingleFieldList,
  TextField,
} from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const EssayList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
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
