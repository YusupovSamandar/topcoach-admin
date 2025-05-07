import { Paper, Typography } from "@mui/material";
import {
  DateField,
  FunctionField,
  NumberField,
  SelectField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";
import { paymentStatusSelect } from "../users/constants";
import { RelationLink } from "../others/RelationLink";
import { TABLE_NAMES } from "../../api/Api";

export const PaymentShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <DateField source="deletedAt" />
      <NumberField source="amount" />
      <SelectField source="status" choices={paymentStatusSelect} />
      <TextField source="transactionId" />
      <TextField source="type" />
      <TextField source="notes" />
      <TextField source="method" />
      <RelationLink
        source="booking"
        sourceLabel="Order"
        resource={TABLE_NAMES.Bookings}
      />
      <RelationLink
        source="user"
        sourceLabel="email"
        resource={TABLE_NAMES.Users}
      />
      <FunctionField
        render={(record) =>
          record && record.data ? (
            <Paper elevation={2} sx={{ padding: 2 }}>
              <Typography variant="subtitle2">Data:</Typography>
              <pre style={{ whiteSpace: "pre-wrap" }}>
                {JSON.stringify(record.data, null, 2)}
              </pre>
            </Paper>
          ) : null
        }
      />
    </SimpleShowLayout>
  </Show>
);
