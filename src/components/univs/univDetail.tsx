import {
  DateField,
  ImageField,
  NumberField,
  Show,
  TabbedShowLayout,
  TextField,
  TranslatableFields,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { ManyToOneList } from "../others/ManyToOneList";
import { OneToOneField } from "../others/OneToOneField";
import { RichTextField } from "../others/fields/RichText";
import { TABLE_NAMES } from "../../api/Api";

export const UnivShow = () => {
  const recordId = useGetRecordId();
  const { data, isPending, error } = useGetOne(TABLE_NAMES.Universities, {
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
          <TranslatableFields
            locales={["en", "ru", "uz", "kk"]}
            groupKey="Info-fields"
          >
            <TextField source="name" />
            <TextField source="description" />
            <TextField source="summary" />
            <TextField source="notes" />
          </TranslatableFields>
          <TextField source="establishedIn" />
          <ManyToOneList
            source="applicationFees"
            resource={TABLE_NAMES.ApplicationFees}
          >
            <NumberField source="fee" />
            <TextField source="currency.name" />
            <TextField source="notes.en" />
          </ManyToOneList>
          <ManyToOneList
            source="acceptanceRates"
            resource={TABLE_NAMES.AcceptanceRates}
          >
            <TextField source="rate" />
            <TextField source="notes.en" />
          </ManyToOneList>
          <ManyToOneList source="rankings" resource={TABLE_NAMES.Rankings}>
            <TextField source="type" />
            <NumberField source="rank" />
          </ManyToOneList>
          <ManyToOneList source="links" resource={TABLE_NAMES.Links}>
            <TextField source="name" />
            <TextField source="url" />
          </ManyToOneList>
          <OneToOneField
            resource={TABLE_NAMES.Locations}
            data={data.location}
            label="Location"
          >
            <TextField source="address.en" />
            <TextField source="continent" />
            <TextField source="region.en" />
            <TextField source="country.en" />
            <TextField source="zipcode" />
          </OneToOneField>
          <ManyToOneList
            source="universityTypes"
            resource={TABLE_NAMES.UniversityTypes}
          >
            <TextField source="name.en" />
            <TextField source="notes" />
          </ManyToOneList>
          <ManyToOneList source="deadlines" resource={TABLE_NAMES.Deadlines}>
            <DateField showTime source="date" />
            <TextField source="name.en" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Contents">
          <RichTextField data={data.content} />
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Degrees">
          <ManyToOneList source="degrees" resource={TABLE_NAMES.Degrees}>
            <TextField source="name.en" />
            <TextField source="description.en" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Undergraduate Majors">
          <ManyToOneList
            source="majors"
            resource={TABLE_NAMES.Majors}
            filter={{ type: "undergraduate" }}
          >
            <TextField source="name.en" />
            <TextField source="description.en" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Graduate Majors">
          <ManyToOneList
            source="majors"
            resource={TABLE_NAMES.Majors}
            filter={{ type: "graduate" }}
          >
            <TextField source="name.en" />
            <TextField source="description.en" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Media">
          <ManyToOneList source="media" resource={TABLE_NAMES.Media}>
            <ImageField source="url" label="Image" />
            <TextField source="type" />
            <TextField source="url" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Exams">
          <ManyToOneList
            source="requiredExams"
            resource={TABLE_NAMES.RequiredExams}
          >
            <TextField source="certification.name" />
            <TextField source="name" />
            <TextField source="description.en" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Scholarships">
          <ManyToOneList
            source="scholarships"
            resource={TABLE_NAMES.Scholarships}
          >
            <TextField source="type" />
            <TextField source="name.en" />
            <TextField source="url" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
      </TabbedShowLayout>
    </Show>
  );
};
