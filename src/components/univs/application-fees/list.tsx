import { FunctionField, TextField } from "react-admin";
import { ListWrapper } from "../../others/ListWrapper";
import { DateFieldFormatted } from "../../others/fields/DateField";

export const ApplicationFeeList = () => (
  <ListWrapper>
    <TextField source="id" />
    <DateFieldFormatted source="createdAt" />
    <DateFieldFormatted source="updatedAt" />
    <TextField source="deletedAt" />
    <FunctionField
      source="fee"
      render={(record) => `${record?.currency?.symbol ?? ""} ${record.fee}`}
    />

    <TextField source="notes.en" />
  </ListWrapper>
);
