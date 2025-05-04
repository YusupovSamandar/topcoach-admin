import { DateField, NumberField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const PaymentPlanList = () => (
  <ListWrapper noCreate>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <NumberField source="minutes" />
    <TextField source="type" />
    <NumberField source="prices.expert" />
    <NumberField source="aiSearchCount" />
  </ListWrapper>
);
