import { DateField, TextField, TextInput } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { ResourceFilterType } from "../../../configs/types";
import { AdditionalEventFormsResponsesSchema } from "../../../api/Api";

const resourceFilters: ResourceFilterType<AdditionalEventFormsResponsesSchema> =
  {
    id: <TextInput source="id" label="ID" />,
    value: <TextInput source="value" label="Response" />,
  };

export const ExtraFormResponseList = () => (
  <ListWrapper noCreate filters={resourceFilters}>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="value" />
    <TextField source="multipleValues" />
  </ListWrapper>
);
