import {
  NumberField,
  SelectField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { ManyToOneList } from "../../others/ManyToOneList";
import { RelationLink } from "../../others/RelationLink";
import { SessionTypeSelect } from "../../users/constants";

export const BookingShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateFieldFormatted source="createdAt" />
        <DateFieldFormatted source="updatedAt" />
        <TextField source="deletedAt" />
        <TextField source="status" />
        <NumberField source="totalMinutes" />
        <NumberField source="usedMinutes" />
        <RelationLink
          source="mentor"
          sourceLabel="email"
          resource={TABLE_NAMES.Users}
        />
        <RelationLink
          source="student"
          sourceLabel="email"
          resource={TABLE_NAMES.Users}
        />
        <RelationLink
          source="paymentPlan"
          sourceLabel="type"
          resource={TABLE_NAMES.PaymentPlans}
        />
        <ManyToOneList source="payments" resource={TABLE_NAMES.Payments}>
          <TextField source="transactionId" />
          <TextField source="method" />
          <TextField source="amount" />
        </ManyToOneList>
        <ManyToOneList source="sessions" resource={TABLE_NAMES.Sessions}>
          <SelectField source="type" choices={SessionTypeSelect} />
          <DateFieldFormatted showTime source="date" />
        </ManyToOneList>
      </SimpleShowLayout>
    </Show>
  );
};
