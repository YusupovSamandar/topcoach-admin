import {
  ArrayField,
  Datagrid,
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
} from "react-admin";
import { ResourceNames } from "../../constants";
import { ManyToOneList } from "../others/ManyToOneList";

export const UnivShow = () => {
  return (
    <Show>
      {" "}
      <SimpleShowLayout>
        {" "}
        <TextField source="id" aria-readonly />{" "}
        <DateField source="createdAt" aria-readonly />{" "}
        <DateField source="updatedAt" aria-readonly />{" "}
        <TextField source="deletedAt" aria-readonly />{" "}
        <TextField source="name" /> <TextField source="description" />{" "}
        <TextField source="summary" /> <TextField source="notes" />{" "}
        <NumberField source="establishedIn" />{" "}
        <ManyToOneList
          source="applicationFees"
          resource={ResourceNames.appFees}
        >
          <TextField source="id" aria-readonly />
          <NumberField source="fee" />
          <TextField source="notes" />
          <TextField source="currency.name" aria-readonly />
        </ManyToOneList>{" "}
        {/* <ArrayField source="rankings" resource={ResourceNames.}>
          <Datagrid>
            <TextField source="id" aria-readonly />
            <TextField source="type" />
            <NumberField source="rank" />
          </Datagrid>
        </ArrayField>{" "} */}
        <TextField source="acceptanceRates" />{" "}
        <ArrayField source="universityTypes">
          <Datagrid>
            <TextField source="id" aria-readonly />
            <TextField source="name" />
            <TextField source="notes" />
          </Datagrid>
        </ArrayField>{" "}
        <TextField source="links" /> <TextField source="degrees" />{" "}
        <TextField source="majors" /> <TextField source="media" />{" "}
        <TextField source="requiredExams" /> <TextField source="scholarships" />{" "}
        <TextField source="deadlines" /> <TextField source="location.id" />{" "}
        <TextField source="users" />{" "}
      </SimpleShowLayout>{" "}
    </Show>
  );
};
