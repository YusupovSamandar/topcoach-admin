import {
  DateField,
  Show,
  SimpleShowLayout,
  TextField,
  useShowController,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { ManyToOneList } from "../../others/ManyToOneList";
import { OneToOneField } from "../../others/OneToOneField";
export const EventFormShow = () => {
  // 2. Use the hook to get the record
  const { record, isLoading, error } = useShowController();

  // Handle loading and error states
  if (isLoading || error || !record) {
    return null;
  }
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" /> <DateField source="createdAt" />
        <DateField source="updatedAt" /> <TextField source="deletedAt" />
        <TextField source="type" />
        <ManyToOneList
          source="additionalForms"
          resource={TABLE_NAMES.AdditionalEventForms}
        >
          <TextField source="id" />
          <TextField source="label.en" />
          <TextField source="inputType" />
          <TextField source="options" />
        </ManyToOneList>
        <ManyToOneList source="essays" resource={TABLE_NAMES.Essays}>
          <TextField source="id" />
          <TextField source="title" />
        </ManyToOneList>
        <OneToOneField
          data={record.event} // Pass the nested event object
          resource={TABLE_NAMES.Events} // Specify the resource name for events
          label="Event Details" // Set a label for this section
        >
          {/* Add the fields you want to display from the event object */}
          <TextField source="id" />
          <TextField source="name" label="Event Name" /> {/* Example field */}
          <DateField source="startDate" label="Start Date" />{" "}
          {/* Example field */}
          {/* Add other relevant fields from the event object here */}
        </OneToOneField>
      </SimpleShowLayout>
    </Show>
  );
};
