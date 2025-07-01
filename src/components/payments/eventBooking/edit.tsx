import { Edit, SelectInput, SimpleForm, TextInput } from "react-admin";
import { BookingStatusSelect } from "../../users/constants";

export const EventBookingEdit = () => (
  <Edit>
    <SimpleForm>
      <SelectInput source="status" choices={BookingStatusSelect} />
      <TextInput source="totalAmount" readOnly />
      <TextInput source="discountAmount" readOnly />
      <TextInput source="finalAmount" readOnly />
      <TextInput source="appliedDiscount" readOnly />
    </SimpleForm>
  </Edit>
);
