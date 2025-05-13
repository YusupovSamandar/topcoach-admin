import {
  DateInput,
  Edit,
  NumberInput,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";
import { BookingStatusSelect } from "../../users/constants";

export const BookingEdit = () => (
  <Edit redirect="show">
    <SimpleForm>
      <TextInput source="id" readOnly />
      <DateInput source="createdAt" readOnly />
      <DateInput source="updatedAt" readOnly />
      <SelectInput source="status" choices={BookingStatusSelect} />
      <NumberInput source="totalMinutes" />
      <DateInput source="usedMinutes" />
      {/* <TextInput source="sessions" /> */}
      <TextInput source="mentor.id" />
      <TextInput source="student.id" />
      <TextInput source="paymentPlan.type" />
    </SimpleForm>
  </Edit>
);
