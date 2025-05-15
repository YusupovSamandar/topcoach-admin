import {
  ArrayField,
  ChipField,
  DateField,
  EmailField,
  SingleFieldList,
  TextField,
  TextInput,
} from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { ResourceFilterType } from "../../../configs/types";
import { ApplicationsSchema } from "../../../api/Api";
import ExportApplications from "./export/exportApplications";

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
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <TextField source="deletedAt" />
      <TextField source="fullName" />
      <TextField source="primaryPhoneNumber" />
      <TextField source="secondaryPhoneNumber" />
      <DateField source="birthDate" />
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
