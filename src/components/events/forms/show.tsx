import {
  DateField,
  SelectField,
  Show,
  SimpleShowLayout,
  TextField,
  useShowController,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { ManyToOneList } from "../../others/ManyToOneList";
import { RelationLink } from "../../others/RelationLink";
import {
  EventFormTypeSelect,
  EventInputTypeSelect,
} from "../../users/constants";
export const EventFormShow = () => {
  const { record, isLoading, error } = useShowController();

  if (isLoading || error || !record) {
    return null;
  }
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" /> <DateField source="createdAt" />
        <DateField source="updatedAt" /> <TextField source="deletedAt" />
        <SelectField source="type" choices={EventFormTypeSelect} />
        <ManyToOneList
          source="additionalForms"
          resource={TABLE_NAMES.AdditionalEventForms}
        >
          <TextField source="id" />
          <TextField source="label.en" />
          <SelectField source="inputType" choices={EventInputTypeSelect} />
          <TextField source="options" />
        </ManyToOneList>
        <ManyToOneList source="essays" resource={TABLE_NAMES.Essays}>
          <TextField source="id" />
          <TextField source="title" />
        </ManyToOneList>
        <RelationLink
          source="event"
          sourceLabel="name"
          resource={TABLE_NAMES.Events}
        />
      </SimpleShowLayout>
    </Show>
  );
};
