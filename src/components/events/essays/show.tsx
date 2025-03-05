import {
  ArrayField,
  Datagrid,
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";
export const EssayShow = () => (
  <Show>
    {" "}
    <SimpleShowLayout>
      {" "}
      <TextField source="id" /> <DateField source="createdAt" />{" "}
      <DateField source="updatedAt" /> <TextField source="deletedAt" />{" "}
      <TextField source="title" /> <NumberField source="maxWordLimit" />{" "}
      <ArrayField source="userEssays">
        <Datagrid>
          <TextField source="id" />
          <DateField source="createdAt" />
          <DateField source="updatedAt" />
          <TextField source="deletedAt" />
          <TextField source="content" />
          <TextField source="aiReviewContent" />
        </Datagrid>
      </ArrayField>{" "}
    </SimpleShowLayout>{" "}
  </Show>
);
