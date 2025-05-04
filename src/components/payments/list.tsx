import {
  DateField,
  NumberField,
  ReferenceField,
  SelectInput,
  TextField,
} from "react-admin";
import { ListWrapper } from "../others/ListWrapper";
import { ResourceFilterType } from "../../configs/types";
import { PaymentsSchema } from "../../api/Api";
import { paymentMethodSelect, paymentStatusSelect } from "../users/constants";
import { defaultSelectFilterStyles } from "../styles";

const resourceFilters: ResourceFilterType<PaymentsSchema> = {
  id: <TextField source="id" label="ID" />,
  transactionId: <TextField source="transactionId" label="Transaction Id" />,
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
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <NumberField source="amount" />
    <TextField source="status" />
    <ReferenceField source="transactionId" reference="transactions" />
    <TextField source="type" />
    <ReferenceField source="data._id" reference="data.s" />
    <TextField source="notes" />
    <TextField source="method" />
  </ListWrapper>
);
