import { TextField, TextInput } from "react-admin";
import { AdditionalEventFormsResponsesSchema } from "../../../api/Api";
import { ResourceFilterType } from "../../../configs/types";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { ListWrapper } from "../../others/ListWrapper";

const resourceFilters: ResourceFilterType<AdditionalEventFormsResponsesSchema> =
  {
    id: <TextInput source="id" label="ID" />,
    value: <TextInput source="value" label="Response" />,
  };

export const ExtraFormResponseList = () => (
  <ListWrapper noCreate filters={resourceFilters}>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="value" />
    <TextField source="multipleValues" />
  </ListWrapper>
);
