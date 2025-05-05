import {
  DateInput,
  Edit,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";
import { ApplicationStatusSelect } from "../../users/constants";
export const ApplicationEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" /> <DateInput source="createdAt" />
      <DateInput source="updatedAt" /> <DateInput source="deletedAt" />
      <TextInput source="fullName" /> <TextInput source="primaryPhoneNumber" />
      <TextInput source="secondaryPhoneNumber" />
      <DateInput source="birthDate" /> <TextInput source="email" />
      <SelectInput source="status" choices={ApplicationStatusSelect} />
      {/* <ReferenceInput
        source="event.id"
        reference={TABLE_NAMES.EventForms}
        perPage={20}
      >
        <AutocompleteInput
          optionText="type"
          optionValue="id"
          filterToQuery={(searchText) => ({ type: searchText })}
        />
      </ReferenceInput> */}
      {/* <ReferenceInput
        source="user.id"
        reference={TABLE_NAMES.Users}
        perPage={50}
      >
        <AutocompleteInput
          optionText="email"
          optionValue="id"
          filterToQuery={(searchText) => ({ email: searchText })}
        />
      </ReferenceInput> */}
    </SimpleForm>
  </Edit>
);
