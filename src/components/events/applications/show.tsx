import {
  FunctionField,
  SelectField,
  Show,
  TabbedShowLayout,
  TextField,
  UrlField,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { ManyToOneList } from "../../others/ManyToOneList";
import { RelationLink } from "../../others/RelationLink";
import {
  ApplicationStatusSelect,
  EventInputTypeSelect,
} from "../../users/constants";
export const ApplicationShow = () => {
  return (
    <Show>
      <TabbedShowLayout syncWithLocation={false}>
        <TabbedShowLayout.Tab label="Info">
          <TextField source="id" />
          <DateFieldFormatted source="createdAt" />
          <DateFieldFormatted source="updatedAt" />
          <DateFieldFormatted source="deletedAt" />
          <TextField source="fullName" />
          <TextField source="country" />
          <TextField source="email" />
          <TextField source="emergencyContact" />
          <DateFieldFormatted source="birthDate" />
          <TextField source="jshshir" />
          <TextField source="parentEmail" />
          <TextField source="parentFullName" />
          <TextField source="parentPhoneNumber" />
          <TextField source="passportIssuingAuthority" />
          <TextField source="passportNumber" />
          <TextField source="region" />
          <SelectField source="status" choices={ApplicationStatusSelect} />
          <RelationLink
            source="eventForm"
            sourceLabel="type"
            resource={TABLE_NAMES.EventForms}
          />
          <RelationLink
            source="user"
            sourceLabel="email"
            resource={TABLE_NAMES.Users}
          />
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="User Essays">
          <ManyToOneList source="useressays" resource={TABLE_NAMES.UserEssays}>
            <TextField source="essay.title" />
            <TextField source="content" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Question Responses">
          <ManyToOneList
            source="additionalFormResponses"
            resource={TABLE_NAMES.AdditionalEventFormsResponses}
          >
            <TextField source="additionalEventForm.label.en" label="Question" />
            <SelectField
              source="additionalEventForm.inputType"
              label="Question Type"
              choices={EventInputTypeSelect}
            />
            <FunctionField
              source="value"
              label="Response"
              render={(record) => {
                if (
                  !Array.isArray(record.value) &&
                  record.value?.includes("http")
                ) {
                  return (
                    <UrlField
                      source="value"
                      label="Response"
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  );
                }
                return <TextField source="value" label="Response" />;
              }}
            />
            <TextField source="multipleValues" label="Select Values" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
      </TabbedShowLayout>
    </Show>
  );
};
