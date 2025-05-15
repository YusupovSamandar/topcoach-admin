import { NumberField, SelectInput, TextField } from "react-admin";
import { BookingsSchema } from "../../../api/Api";
import { ResourceFilterType } from "../../../configs/types";
import { DateFieldFormatted } from "../../others/fields/DateField";
import { ListWrapper } from "../../others/ListWrapper";
import { defaultSelectFilterStyles } from "../../styles";
import { BookingStatusSelect } from "../../users/constants";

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
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <TextField source="status" />
    <NumberField source="totalMinutes" />
    <NumberField source="usedMinutes" />
  </ListWrapper>
);
