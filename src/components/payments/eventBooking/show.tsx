import { Show, SimpleShowLayout, TextField } from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { ManyToOneList } from "../../others/ManyToOneList";
import { RelationLink } from "../../others/RelationLink";

export const EventBookingShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateFieldFormatted source="createdAt" />
      <DateFieldFormatted source="updatedAt" />
      <DateFieldFormatted source="deletedAt" />
      <TextField source="status" />
      <TextField source="totalAmount" />
      <TextField source="discountAmount" />
      <TextField source="finalAmount" />
      <TextField source="appliedDiscount" />
      <RelationLink
        source="user"
        sourceLabel="email"
        resource={TABLE_NAMES.Users}
      />
      <ManyToOneList source="payments" resource={TABLE_NAMES.Payments}>
        <TextField source="transactionId" />
        <TextField source="method" />
        <TextField source="amount" />
      </ManyToOneList>
      <TextField source="eventForm.id" />
      <RelationLink
        source="eventForm"
        sourceLabel="type"
        resource={TABLE_NAMES.EventForms}
      />
    </SimpleShowLayout>
  </Show>
);
