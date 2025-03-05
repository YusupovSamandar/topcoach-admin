import {
  ArrayInput,
  DateInput,
  Edit,
  NumberInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
} from "react-admin";
export const CurrencyEdit = () => (
  <Edit>
    {" "}
    <SimpleForm>
      {" "}
      <TextInput source="id" /> <DateInput source="createdAt" />{" "}
      <DateInput source="updatedAt" /> <TextInput source="deletedAt" />{" "}
      <TextInput source="name" /> <TextInput source="symbol" />{" "}
      {/* <ArrayInput source="applicationFees">
        <SimpleFormIterator>
          <TextInput source="id" />
          <DateInput source="createdAt" />
          <DateInput source="updatedAt" />
          <TextInput source="deletedAt" />
          <NumberInput source="fee" />
          <TextInput source="notes" />
          <TextInput source="currency.id" />
        </SimpleFormIterator>
      </ArrayInput>{" "} */}
    </SimpleForm>{" "}
  </Edit>
);
