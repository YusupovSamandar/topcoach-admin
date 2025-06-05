import {
  BooleanField,
  DateField,
  FunctionField,
  ImageField,
  Show,
  TabbedShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { RichTextField } from "../../others/fields/RichText";
import { TABLE_NAMES } from "../../../api/Api";
import { ManyToOneList } from "../../others/ManyToOneList";

export const BlogShow = () => {
  const recordId = useGetRecordId();
  const { data, isPending, error } = useGetOne(TABLE_NAMES.Blogs, {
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
          <TextField source="title.en" />
          <TextField source="author" />
          <TextField source="subtitle.en" />
          <BooleanField source="showOnHomePage" />
          <DateField source="publishedDate" />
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
          <RichTextField data={data.content} />
        </TabbedShowLayout.Tab>
      </TabbedShowLayout>
    </Show>
  );
};
