import { FunctionField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const TuitionFeeList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <FunctionField
      source="fee"
      label="Cost"
      render={(record) => `${record?.currency?.symbol ?? ""} ${record.fee}`}
    />
    <TextField source="notes" />
  </ListWrapper>
);
