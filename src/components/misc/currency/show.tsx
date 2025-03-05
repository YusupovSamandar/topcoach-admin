import { DateField, Show, SimpleShowLayout, TextField } from "react-admin";
export const CurrencyShow = () => (
  <Show>
    {" "}
    <SimpleShowLayout>
      {" "}
      <TextField source="id" /> <DateField source="createdAt" />{" "}
      <DateField source="updatedAt" /> <TextField source="deletedAt" />{" "}
      <TextField source="name" /> <TextField source="symbol" />{" "}
      {/* <ArrayField source="applicationFees">
        <Datagrid>
          <TextField source="id" />
          <DateField source="createdAt" />
          <DateField source="updatedAt" />
          <TextField source="deletedAt" />
          <NumberField source="fee" />
          <TextField source="notes" />
          <TextField source="currency.id" />
        </Datagrid>
      </ArrayField>{" "} */}
    </SimpleShowLayout>{" "}
  </Show>
);
