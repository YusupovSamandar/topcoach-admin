import { Show, SimpleShowLayout, TextField } from "react-admin";
import { DateFieldFormatted } from "../../others/fields/DateField";
export const CurrencyShow = () => (
  <Show>
    {" "}
    <SimpleShowLayout>
      {" "}
      <TextField source="id" /> <DateFieldFormatted source="createdAt" />{" "}
      <DateFieldFormatted source="updatedAt" /> <TextField source="deletedAt" />{" "}
      <TextField source="name" /> <TextField source="symbol" />{" "}
      {/* <ArrayField source="applicationFees">
        <Datagrid>
          <TextField source="id" />
          <DateFieldFormatted source="createdAt" />
          <DateFieldFormatted source="updatedAt" />
          <TextField source="deletedAt" />
          <NumberField source="fee" />
          <TextField source="notes" />
          <TextField source="currency.id" />
        </Datagrid>
      </ArrayField>{" "} */}
    </SimpleShowLayout>{" "}
  </Show>
);
