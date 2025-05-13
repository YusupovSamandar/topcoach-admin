import {
  DateInput,
  Edit,
  NumberInput,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";
import { PaymentPlanTypeSelect } from "../../users/constants";

export const PaymentPlanEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <NumberInput source="minutes" />
      <SelectInput source="type" readOnly choices={PaymentPlanTypeSelect} />
      <NumberInput source="prices.expert" />
      <NumberInput source="prices.senior" />
      <NumberInput source="prices.junior" />
      <NumberInput source="aiSearchCount" />
      <TextInput source="currency.name" readOnly />
    </SimpleForm>
  </Edit>
);
