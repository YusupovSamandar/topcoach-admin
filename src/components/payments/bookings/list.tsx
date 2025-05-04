import { DateField, NumberField, SelectInput, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { ResourceFilterType } from "../../../configs/types";
import { BookingsSchema } from "../../../api/Api";
import { BookingStatusSelect } from "../../users/constants";
import { defaultSelectFilterStyles } from "../../styles";

const resourceFilters: ResourceFilterType<BookingsSchema> = {
  id: <TextField source="id" label="ID" />,
  status: (
    <SelectInput
      label="Status"
      source="status"
      choices={BookingStatusSelect}
      sx={defaultSelectFilterStyles}
    />
  ),
};

export const BookingList = () => (
  <ListWrapper noCreate filters={resourceFilters}>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="status" />
    <NumberField source="totalMinutes" />
    <NumberField source="usedMinutes" />
  </ListWrapper>
);
