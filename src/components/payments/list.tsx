import { NumberField, SelectInput, TextField, TextInput } from "react-admin";
import { PaymentsSchema } from "../../api/Api";
import { ResourceFilterType } from "../../configs/types";
import { DateFieldFormatted } from "../others/fields/DateField";
import { ListWrapper } from "../others/ListWrapper";
import { defaultSelectFilterStyles } from "../styles";
import { paymentMethodSelect, paymentStatusSelect } from "../users/constants";

const resourceFilters: ResourceFilterType<PaymentsSchema> = {
  id: <TextInput source="id" label="ID" />,
  transactionId: <TextInput source="transactionId" label="Transaction Id" />,
  method: (
    <SelectInput
      label="Method"
      source="method"
      choices={paymentMethodSelect}
      sx={defaultSelectFilterStyles}
    />
  ),
  status: (
    <SelectInput
      label="Status"
      source="status"
      choices={paymentStatusSelect}
      sx={defaultSelectFilterStyles}
    />
  ),
};

export const PaymentList = () => (
  <ListWrapper noCreate filters={resourceFilters}>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <DateFieldFormatted source="deletedAt" />
    <NumberField source="amount" />
    <TextField source="status" />
    <TextField source="transactionId" />
    <TextField source="type" />
    <TextField source="notes" />
    <TextField source="method" />
  </ListWrapper>
);
