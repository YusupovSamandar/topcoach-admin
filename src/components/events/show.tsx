import {
  DateField,
  FunctionField,
  ImageField,
  NumberField,
  SelectField,
  Show,
  TabbedShowLayout,
  TextField,
  TranslatableFields,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { localesList } from "../../constants";
import { ManyToOneList } from "../others/ManyToOneList";
import { TABLE_NAMES } from "../../api/Api";
import { RichTextField } from "../others/fields/RichText";
import { EventFormTypeSelect } from "../users/constants";

export const EventShow = () => {
  const recordId = useGetRecordId();
  const { data, isPending, error } = useGetOne(TABLE_NAMES.Events, {
    id: recordId as string,
  });

  if (isPending || error) return null;
  return (
    <Show>
      <TabbedShowLayout syncWithLocation={false}>
        <TabbedShowLayout.Tab label="Basics">
          <TextField source="id" />
          <DateField source="createdAt" />
          <DateField source="updatedAt" />
          <TextField source="deletedAt" />
          <TranslatableFields
            locales={localesList}
            groupKey="translatableFields"
          >
            <TextField source="title" />
            <TextField source="summary" />
          </TranslatableFields>
          <DateField source="startDate" />
          <DateField source="endDate" />
          <DateField source="deadline" />
          <NumberField source="price" />
          <DateField source="applicationStartDate" />
          <ManyToOneList source="forms" resource={TABLE_NAMES.EventForms}>
            <SelectField source="type" choices={EventFormTypeSelect} />
          </ManyToOneList>
          <ManyToOneList source="media" resource={TABLE_NAMES.Media}>
            <FunctionField
              label="Preview"
              source="media"
              render={(record: any) => {
                if (record.type === "video")
                  return (
                    <video
                      controls
                      src={`${record.url}`}
                      style={{ maxWidth: "100%", maxHeight: "300px" }}
                    />
                  );
                else return <ImageField source="url" />;
              }}
            />
            <TextField source="type" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Content">
          <TranslatableFields
            locales={localesList}
            groupKey="translatableFields"
          >
            <RichTextField data={data.content} />
          </TranslatableFields>
        </TabbedShowLayout.Tab>
      </TabbedShowLayout>
    </Show>
  );
};
