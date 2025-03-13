import {
  DateField,
  ImageField,
  NumberField,
  Show,
  TabbedShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { ResourceNames } from "../../constants";
import { ManyToOneList } from "../others/ManyToOneList";
import { OneToOneField } from "../others/OneToOneField";
import { RichTextField } from "../others/fields/RichText";

export const UnivShow = () => {
  const recordId = useGetRecordId();
  const { data, isPending, error } = useGetOne(ResourceNames.universities, {
    id: recordId as string,
  });

  if (isPending || error) return null;
  return (
    <Show>
      <TabbedShowLayout syncWithLocation={false}>
        <TabbedShowLayout.Tab label="Info">
          <TextField source="id" />
          <DateField source="createdAt" />
          <DateField source="updatedAt" />
          <TextField source="deletedAt" />
          <TextField source="name" /> <TextField source="description" />
          <TextField source="summary" /> <TextField source="notes" />
          <TextField source="establishedIn" />
          <ManyToOneList
            source="applicationFees"
            resource={ResourceNames.appFees}
          >
            <NumberField source="fee" />
            <TextField source="currency.name" />
            <TextField source="notes" />
          </ManyToOneList>
          <ManyToOneList
            source="acceptanceRates"
            resource={ResourceNames.accRates}
          >
            <TextField source="rate" />
            <TextField source="notes" />
          </ManyToOneList>
          <ManyToOneList source="rankings" resource={ResourceNames.rankings}>
            <TextField source="type" />
            <NumberField source="rank" />
          </ManyToOneList>
          <ManyToOneList source="links" resource={ResourceNames.links}>
            <TextField source="name" />
            <TextField source="url" />
          </ManyToOneList>
          <OneToOneField
            resource={ResourceNames.locations}
            data={data.location}
            label="Location"
          >
            <TextField source="address" />
            <TextField source="continent" />
            <TextField source="region" />
            <TextField source="country" />
            <TextField source="zipcode" />
          </OneToOneField>
          <ManyToOneList
            source="universityTypes"
            resource={ResourceNames.univtypes}
          >
            <TextField source="name" />
            <TextField source="notes" />
          </ManyToOneList>
          <ManyToOneList source="deadlines" resource={ResourceNames.deadlines}>
            <DateField source="date" />
            <TextField source="name" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Contents">
          <RichTextField data={data.content} />
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Degrees">
          <ManyToOneList source="degrees" resource={ResourceNames.degrees}>
            <TextField source="name" />
            <TextField source="description" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Majors">
          <ManyToOneList source="majors" resource={ResourceNames.majors}>
            <TextField source="name" />
            <TextField source="description" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Media">
          <ManyToOneList source="media" resource={ResourceNames.media}>
            <ImageField source="url" label="Image" />
            <TextField source="type" />
            <TextField source="url" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Exams">
          <ManyToOneList
            source="requiredExams"
            resource={ResourceNames.reqexams}
          >
            <TextField source="certification.name" />
            <TextField source="name" />
            <TextField source="description" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Scholarships">
          <ManyToOneList
            source="scholarships"
            resource={ResourceNames.scholarships}
          >
            <TextField source="type" />
            <TextField source="name" />
            <TextField source="url" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
      </TabbedShowLayout>
    </Show>
  );
};
