import {
  AutocompleteInput,
  DateInput,
  Edit,
  NumberInput,
  ReferenceInput,
  SimpleForm,
  TextInput,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";

export const TuitionFeeEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <DateInput source="deletedAt" readOnly />
      <NumberInput source="fee" />
      <TextInput source="notes" />
      <ReferenceInput source="currency.id" reference={TABLE_NAMES.Currencies}>
        <AutocompleteInput
          optionText="name"
          optionValue="id"
          parse={(value) => {
            return value === "not defined" ? null : value;
          }}
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
      <ReferenceInput
        source="university.id"
        reference={TABLE_NAMES.Universities}
        perPage={200}
      >
        <AutocompleteInput
          optionText="name.en"
          optionValue="id"
          inputText={(record) => record?.name?.en || ""} // For displaying the selected value
          matchSuggestion={() => true} // Usually needed with inputText function
          // parse={(value) => {
          //   return value === "not defined" ? null : value;
          // }}
          filterToQuery={(searchText) => ({ name: searchText })}
        />
      </ReferenceInput>
    </SimpleForm>
  </Edit>
);
