import {
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { OneToOneField } from "../../others/OneToOneField";
import { TABLE_NAMES } from "../../../api/Api";
import { ManyToOneList } from "../../others/ManyToOneList";

export const BookingShow = () => {
  const dataId = useGetRecordId();
  const { data, isPending, error } = useGetOne(TABLE_NAMES.Bookings, {
    id: dataId as string,
  });
  if (isPending || error) return null;
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateField source="createdAt" />
        <DateField source="updatedAt" />
        <TextField source="deletedAt" />
        <TextField source="status" />
        <NumberField source="totalMinutes" />
        <DateField source="usedMinutes" />
        <OneToOneField
          data={data.mentor}
          resource={TABLE_NAMES.Users}
          label="Mentor"
        >
          <TextField source="id" />
          <TextField source="email" />
        </OneToOneField>
        <OneToOneField
          data={data.student}
          resource={TABLE_NAMES.Users}
          label="Student"
        >
          <TextField source="id" />
          <TextField source="email" />
        </OneToOneField>
        <OneToOneField
          data={data.paymentPlan}
          resource={TABLE_NAMES.PaymentPlans}
          label="Payment Plan"
        >
          <TextField source="id" />
        </OneToOneField>
        <ManyToOneList source="payments" resource={TABLE_NAMES.Payments}>
          <TextField source="id" />
          <TextField source="amount" />
        </ManyToOneList>
      </SimpleShowLayout>
    </Show>
  );
};
