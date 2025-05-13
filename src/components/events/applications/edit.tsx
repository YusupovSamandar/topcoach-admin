import {
  AutocompleteInput,
  DateInput,
  Edit,
  Labeled,
  ReferenceInput,
  SelectInput,
  TabbedForm,
  TextArrayInput,
  TextInput,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { OneToManyInput } from "../../others/inputs/OneToManyInput";
import { ApplicationStatusSelect } from "../../users/constants";
import { RelationLink } from "../../others/RelationLink";
export const ApplicationEdit = () => {
  const recordId = useGetRecordId();
  const { data, isPending, error } = useGetOne(TABLE_NAMES.Applications, {
    id: recordId as string,
  });

  if (isPending || error) return null;
  const eventFormFilter = data?.eventForm?.event?.id
    ? { event: { id: data?.eventForm?.event?.id } }
    : undefined;
  return (
    <Edit redirect="show">
      <TabbedForm syncWithLocation={false}>
        <TabbedForm.Tab label="General">
          <Labeled label="Event" sx={{ marginBottom: 2 }}>
            <RelationLink
              source={"eventForm.event"}
              sourceLabel="title.en"
              resource={TABLE_NAMES.Events}
            />
          </Labeled>
          <Labeled label="User" sx={{ marginBottom: 2 }}>
            <RelationLink
              source={"user"}
              sourceLabel="email"
              resource={TABLE_NAMES.Users}
            />
          </Labeled>
          <ReferenceInput
            source="eventForm.id"
            reference={TABLE_NAMES.EventForms}
            perPage={20}
            filter={eventFormFilter}
          >
            <AutocompleteInput
              optionText="type"
              optionValue="id"
              label="Form"
              filterToQuery={(searchText) => ({
                type: searchText,
              })}
            />
          </ReferenceInput>
          <SelectInput source="status" choices={ApplicationStatusSelect} />
          <TextInput source="fullName" />
          <TextInput source="primaryPhoneNumber" />
          <TextInput source="secondaryPhoneNumber" />
          <DateInput source="birthDate" />
          <TextInput source="email" />
          <TextInput source="emergencyContact" />
          <TextInput source="jshshir" />
          <TextInput source="parentEmail" />
          <TextInput source="parentFullName" />
          <TextInput source="parentPhoneNumber" />
          <TextInput source="passportIssuingAuthority" />
          <TextInput source="passportNumber" />
          <TextInput source="region" />
        </TabbedForm.Tab>
        <TabbedForm.Tab label="User Essays">
          <OneToManyInput
            label="Essays"
            source="useressays"
            resource={TABLE_NAMES.UserEssays}
          >
            <ReferenceInput
              source="essay.id"
              reference={TABLE_NAMES.Essays}
              label="Essay title"
            >
              <AutocompleteInput
                optionText="title"
                optionValue="id"
                filterToQuery={(searchText) => ({ title: searchText })}
              />
            </ReferenceInput>
            <TextInput source="content" multiline maxRows={6} />
          </OneToManyInput>
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Question Responses">
          <OneToManyInput
            label="Responses"
            source="additionalFormResponses"
            resource={TABLE_NAMES.AdditionalEventFormsResponses}
          >
            <TextInput
              readOnly
              source="additionalEventForm.label.en"
              label="Question"
            />
            <TextInput source="value" label="Response" multiline maxRows={5} />
            <TextArrayInput
              source="multipleValues"
              label="User Selected Values (if any)"
            />
          </OneToManyInput>
        </TabbedForm.Tab>
      </TabbedForm>
    </Edit>
  );
};
