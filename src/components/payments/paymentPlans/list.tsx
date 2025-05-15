import { NumberField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const PaymentPlanList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <NumberField source="minutes" />
    <TextField source="type" />
    <NumberField source="prices.expert" />
    <NumberField source="aiSearchCount" />
  </ListWrapper>
);
