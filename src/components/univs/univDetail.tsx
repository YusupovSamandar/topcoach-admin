import {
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
import { MajorTypeEnum, TABLE_NAMES } from "../../api/Api";
import { ApiClient } from "../../api/client";
import { ManyToOneList } from "../others/ManyToOneList";
import { OneToOneField } from "../others/OneToOneField";
import { AddItemButton } from "../others/buttons/AddItemButton";
import { DateFieldFormatted } from "../others/fields/DateField";
import { RichTextField } from "../others/fields/RichText";
import { UniversitySectorSelect } from "../users/constants";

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
          <DateFieldFormatted source="createdAt" />
          <DateFieldFormatted source="updatedAt" />
          <DateFieldFormatted source="deletedAt" />
          <SelectField source="sector" choices={UniversitySectorSelect} />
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
            create={{
              referenceId: recordId as string,
              referenceKey: "university",
              source: TABLE_NAMES.ApplicationFees,
            }}
            source="applicationFees"
            resource={TABLE_NAMES.ApplicationFees}
          >
            <NumberField source="fee" />
            <TextField source="notes.en" />
          </ManyToOneList>
          <ManyToOneList
            create={{
              referenceId: recordId as string,
              referenceKey: "university",
              source: TABLE_NAMES.TuitionFees,
            }}
            source="tuitionFees"
            resource={TABLE_NAMES.TuitionFees}
          >
            <NumberField source="fee" />
            <TextField source="notes" />
          </ManyToOneList>
          <ManyToOneList
            create={{
              referenceId: recordId as string,
              referenceKey: "university",
              source: TABLE_NAMES.AcceptanceRates,
            }}
            source="acceptanceRates"
            resource={TABLE_NAMES.AcceptanceRates}
          >
            <TextField source="rate" />
            <TextField source="notes.en" />
          </ManyToOneList>
          <ManyToOneList
            create={{
              referenceId: recordId as string,
              referenceKey: "university",
              source: TABLE_NAMES.Rankings,
            }}
            source="rankings"
            resource={TABLE_NAMES.Rankings}
          >
            <TextField source="type" />
            <NumberField source="rank" />
          </ManyToOneList>
          {/* <div> */}
          <ManyToOneList
            create={{
              source: TABLE_NAMES.Links,
              referenceKey: "university",
              referenceId: recordId as string,
            }}
            source="links"
            resource={TABLE_NAMES.Links}
          >
            <TextField source="name" />
            <TextField source="url" />
          </ManyToOneList>

          {/* </div> */}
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
            bulkRemoveOptions={{
              color: "error",
              label: "Delete Selected Rows",
              onBulkRemove(ids) {
                console.log("Type Removing ids", ids);
                return ApiClient.admin.univsRemoveTypesFromUniversity(
                  recordId as string,
                  { typeIds: ids },
                );
              },
              key: "UnivTypesDelete",
            }}
          >
            <TextField source="name.en" />
            <TextField source="notes.en" />
          </ManyToOneList>
          <AddItemButton
            targetResource={TABLE_NAMES.UniversityTypes}
            labelPrefix="Add"
            onAddItem={(universityId, typeIds) =>
              ApiClient.admin.univsAddTypesToUniversity(universityId, {
                typeIds,
              })
            }
            targetLabelField="name.en"
            queryKey="name"
          />
          <ManyToOneList
            create={{
              source: TABLE_NAMES.Deadlines,
              referenceKey: "university",
              referenceId: recordId as string,
            }}
            source="deadlines"
            resource={TABLE_NAMES.Deadlines}
          >
            <DateFieldFormatted showTime source="date" />
            <TextField source="name.en" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Contents">
          <RichTextField data={data.content} />
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Degrees">
          <AddItemButton
            targetResource={TABLE_NAMES.Degrees}
            labelPrefix="Add"
            onAddItem={(universityId, degreeIds) =>
              ApiClient.admin.univsAddDegreesToUniversity(universityId, {
                degreeIds,
              })
            }
            targetLabelField="name.en"
            queryKey="name"
          />
          <ManyToOneList
            source="degrees"
            resource={TABLE_NAMES.Degrees}
            bulkRemoveOptions={{
              color: "error",
              label: "Delete Selected Rows",
              onBulkRemove(ids) {
                console.log("Degree Removing ids", ids);
                return ApiClient.admin.univsRemoveDegreesFromUniversity(
                  recordId as string,
                  { degreeIds: ids },
                );
              },
              key: "UnivDegreeDelete",
            }}
          >
            <TextField source="name.en" />
            <TextField source="description.en" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Undergraduate Majors">
          <AddItemButton
            targetResource={TABLE_NAMES.Majors}
            labelPrefix="Add Undergraduate"
            onAddItem={(universityId, majorIds) =>
              ApiClient.admin.univsAddMajorsToUniversity(universityId, {
                majorIds,
              })
            }
            targetLabelField="name.en"
            queryKey="name"
            additionalFilters={{ type: MajorTypeEnum.Undergraduate }}
          />
          <ManyToOneList
            source="majors"
            resource={TABLE_NAMES.Majors}
            filter={{ type: "undergraduate" }}
            bulkRemoveOptions={{
              color: "error",
              label: "Delete Selected Rows",
              onBulkRemove(ids) {
                console.log("Major Removing ids", ids);
                return ApiClient.admin.univsRemoveMajorsFromUniversity(
                  recordId as string,
                  { majorIds: ids },
                );
              },
              key: "UnivUndergradMajorDelete",
            }}
          >
            <TextField source="name.en" />
            <TextField source="description.en" />
          </ManyToOneList>
        </TabbedShowLayout.Tab>
        <TabbedShowLayout.Tab label="Graduate Majors">
          <AddItemButton
            targetResource={TABLE_NAMES.Majors}
            labelPrefix="Add Graduate"
            onAddItem={(universityId, majorIds) =>
              ApiClient.admin.univsAddMajorsToUniversity(universityId, {
                majorIds,
              })
            }
            targetLabelField="name.en"
            queryKey="name"
            additionalFilters={{ type: MajorTypeEnum.Graduate }}
          />
          <ManyToOneList
            source="majors"
            resource={TABLE_NAMES.Majors}
            filter={{ type: "graduate" }}
            bulkRemoveOptions={{
              color: "error",
              label: "Delete Selected Rows",
              onBulkRemove(ids) {
                console.log("Major Removing ids", ids);
                return ApiClient.admin.univsRemoveMajorsFromUniversity(
                  recordId as string,
                  { majorIds: ids },
                );
              },
              key: "UnivGradMajorDelete",
            }}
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
            create={{
              referenceId: recordId as string,
              referenceKey: "university",
              source: TABLE_NAMES.RequiredExams,
            }}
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
            create={{
              referenceId: recordId as string,
              referenceKey: "university",
              source: TABLE_NAMES.Scholarships,
            }}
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
