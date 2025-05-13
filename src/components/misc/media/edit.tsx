import {
  AutocompleteInput,
  Edit,
  ReferenceInput,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";
import { MediaEnum, TABLE_NAMES } from "../../../api/Api";
import { MediaTypeSelect } from "../../users/constants";
export const MediaEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="url" />
      <TextInput source="tags" />
      <SelectInput
        source="type"
        choices={MediaTypeSelect}
        defaultValue={MediaEnum.Image}
      />
      <ReferenceInput
        source="university.id"
        reference={TABLE_NAMES.Universities}
      >
        <AutocompleteInput
          optionText="name.en"
          optionValue="id"
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
      <ReferenceInput source="userProfile.id" reference={TABLE_NAMES.Profiles}>
        <AutocompleteInput
          optionText="name"
          optionValue="id"
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
      <ReferenceInput source="session.id" reference={TABLE_NAMES.Sessions}>
        <AutocompleteInput
          optionText="id"
          optionValue="id"
          filterToQuery={(searchText) => ({ id: searchText })}
        />
      </ReferenceInput>
      <ReferenceInput source="event.id" reference={TABLE_NAMES.Events}>
        <AutocompleteInput
          optionText="title.en"
          optionValue="id"
          filterToQuery={(searchText) => ({ title: searchText })}
        />
      </ReferenceInput>
      <ReferenceInput source="blog.id" reference={TABLE_NAMES.Blogs}>
        <AutocompleteInput
          optionText="title.en"
          optionValue="id"
          filterToQuery={(searchText) => ({ title: searchText })}
        />
      </ReferenceInput>
    </SimpleForm>
  </Edit>
);
