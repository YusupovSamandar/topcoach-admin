import {
  ArrayInput,
  DateInput,
  Edit,
  ImageField,
  ImageInput,
  NumberInput,
  SelectInput,
  SimpleFormIterator,
  TabbedForm,
  TextInput,
  TranslatableInputs,
  useGetRecordId,
  useUpdate,
} from "react-admin";
import { localesList } from "../../constants";
import { ScholarshipsSelect, UnivRankSelect } from "../users/constants";
import { RichTextInput } from "../others/fields/RichTextInput";

export const UnivEdit = () => {
  const recordId = useGetRecordId();
  const [update, { isPending }] = useUpdate();
  return (
    <Edit>
      <TabbedForm syncWithLocation={false}>
        <TabbedForm.Tab label="Basics">
          <TranslatableInputs locales={localesList} groupKey="Info-fields">
            <TextInput source="name" />
            <TextInput source="description" />
            <TextInput source="summary" type="textarea" />
            <TextInput source="notes" />
          </TranslatableInputs>
          <TextInput source="establishedIn" />
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Content">
          <RichTextInput
            source="content"
            label="University Content"
            resource="universities" // Add this line to specify the resource
          />
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Application fees">
          <ArrayInput source="applicationFees">
            <SimpleFormIterator>
              <NumberInput source="fee" />
              <TranslatableInputs
                locales={localesList}
                groupKey="applicationFees"
              >
                <TextInput source="notes" />
              </TranslatableInputs>
            </SimpleFormIterator>
          </ArrayInput>
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Rankings">
          <ArrayInput source="rankings">
            <SimpleFormIterator>
              <SelectInput source="type" choices={UnivRankSelect} />
              <NumberInput source="rank" />
            </SimpleFormIterator>
          </ArrayInput>
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Acceptance rates">
          <ArrayInput source="acceptanceRates">
            <SimpleFormIterator>
              <TextInput source="rate" />
              <TranslatableInputs
                locales={localesList}
                groupKey="acceptanceRates"
              >
                <TextInput source="notes" />
              </TranslatableInputs>
            </SimpleFormIterator>
          </ArrayInput>
        </TabbedForm.Tab>
        <TabbedForm.Tab label="University types">
          <ArrayInput source="universityTypes">
            <SimpleFormIterator>
              <TranslatableInputs
                locales={localesList}
                groupKey="universityTypes"
              >
                <TextInput source="name" />
                <TextInput source="notes" />
              </TranslatableInputs>
            </SimpleFormIterator>
          </ArrayInput>
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Links">
          <ArrayInput source="links">
            <SimpleFormIterator>
              <TextInput source="name" />
              <TextInput source="url" />
            </SimpleFormIterator>
          </ArrayInput>
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Degrees">
          <ArrayInput source="degrees">
            <SimpleFormIterator>
              <TranslatableInputs locales={localesList} groupKey="degrees">
                <TextInput source="name" />
                <TextInput source="description" />
              </TranslatableInputs>
            </SimpleFormIterator>
          </ArrayInput>
        </TabbedForm.Tab>
        {/* <TabbedForm.Tab label="Majors">
          <ArrayInput source="majors">
            <SimpleFormIterator>
              <TranslatableInputs locales={localesList} groupKey="majors">
                <TextInput source="name" />
                <TextInput source="description" />
              </TranslatableInputs>
            </SimpleFormIterator>
          </ArrayInput>
        </TabbedForm.Tab> */}
        <TabbedForm.Tab label="Media">
          <ArrayInput source="media">
            <SimpleFormIterator>
              <ImageField source="url" label="Image" />
              <TextInput source="type" />
              <TextInput source="url" />
            </SimpleFormIterator>
          </ArrayInput>
          <ImageInput
            source="picture"
            label="University picture"
            accept={{ "image/*": [".png", ".jpg", ".jpeg", ".gif"] }}
          >
            <ImageField source="src" title="title" />
          </ImageInput>
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Required exams">
          <ArrayInput source="requiredExams">
            <SimpleFormIterator>
              <TextInput source="certification.name" />
              <TextInput source="name" />
              <TranslatableInputs
                locales={localesList}
                groupKey="requiredExams"
              >
                <TextInput source="description" />
              </TranslatableInputs>
            </SimpleFormIterator>
          </ArrayInput>
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Scholarships">
          <ArrayInput source="scholarships">
            <SimpleFormIterator>
              <SelectInput source="type" choices={ScholarshipsSelect} />
              <TranslatableInputs locales={localesList} groupKey="scholarships">
                <TextInput source="name" />
              </TranslatableInputs>
              <TextInput source="url" />
            </SimpleFormIterator>
          </ArrayInput>
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Deadlines">
          <ArrayInput source="deadlines">
            <SimpleFormIterator>
              <DateInput source="date" />
              <TranslatableInputs locales={localesList} groupKey="deadlines">
                <TextInput source="name" />
              </TranslatableInputs>
            </SimpleFormIterator>
          </ArrayInput>
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Location">
          <TextInput source="location.continent" />
          <TranslatableInputs locales={localesList} groupKey="location">
            <TextInput source="location.address" />
            <TextInput source="location.region" />
            <TextInput source="location.country" />
          </TranslatableInputs>
          <TextInput source="location.zipcode" />
          <TextInput source="contacts.website" />
        </TabbedForm.Tab>

        {/* <ContactDetails /> */}
        {/* <TextInput source="contacts.id" /> <TextInput source="users" /> */}
      </TabbedForm>
    </Edit>
  );
};
