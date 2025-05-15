import {
  ArrayField,
  ChipField,
  EmailField,
  SingleFieldList,
  TextField,
  TextInput,
} from "react-admin";
import { ApplicationsSchema } from "../../../api/Api";
import ExportApplications from "./export/exportApplications";
import { ResourceFilterType } from "../../../configs/types";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { ListWrapper } from "../../others/ListWrapper";

const resourceFilters: ResourceFilterType<ApplicationsSchema> = {
  id: <TextInput source="id" label="ID" />,
  fullName: <TextInput source="fullName" label="Full Name" />,
};

export const ApplicationList = () => (
  <div>
    <ListWrapper
      CustomExport={ExportApplications}
      noCreate
      filters={resourceFilters}
    >
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="fullName" />
      <TextField source="primaryPhoneNumber" />
      <TextField source="secondaryPhoneNumber" />
      <DateFieldFormatted source="birthDate" />
      <EmailField source="email" />
      <TextField source="status" />
      <TextField source="essays" />
      <ArrayField source="additionalFormResponses">
        <SingleFieldList>
          <ChipField source="id" />
        </SingleFieldList>
      </ArrayField>
    </ListWrapper>
  </div>
);
