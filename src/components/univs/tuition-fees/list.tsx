import { DateField, FunctionField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";

export const TuitionFeeList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateField source="createdAt" />
    <DateField source="updatedAt" />
    <TextField source="deletedAt" />
    <FunctionField
      source="fee"
      label="Cost"
      render={(record) => `${record?.currency?.symbol ?? ""} ${record.fee}`}
    />
    <TextField source="notes" />
  </ListWrapper>
);
