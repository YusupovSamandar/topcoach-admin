import {
  ArrayInput,
  DateInput,
  Edit,
  ImageField,
  ImageInput,
  NumberInput,
  SelectInput,
  SimpleForm,
  SimpleFormIterator,
  TabbedShowLayout,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../constants";
import { ScholarshipsSelect, UnivRankSelect } from "../users/constants";

export const UnivEdit = () => {
  return (
    <Edit>
      <SimpleForm>
        <TabbedShowLayout syncWithLocation={false}>
          {/* <RichTextInput source="content" /> */}

          <TranslatableInputs locales={localesList} groupKey="Info-fields">
            <TextInput source="name" />
            <TextInput source="description" />
            <TextInput source="summary" type="textarea" />
            <TextInput source="notes" />
          </TranslatableInputs>
          <TextInput source="establishedIn" />
          <TabbedShowLayout.Tab label="Application Fees">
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
          </TabbedShowLayout.Tab>
          <ArrayInput source="rankings">
            <SimpleFormIterator>
              <SelectInput source="type" choices={UnivRankSelect} />
              <NumberInput source="rank" />
            </SimpleFormIterator>
          </ArrayInput>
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
          <ArrayInput source="links">
            <SimpleFormIterator>
              <TextInput source="name" />
              <TextInput source="url" />
            </SimpleFormIterator>
          </ArrayInput>
          <ArrayInput source="degrees">
            <SimpleFormIterator>
              <TranslatableInputs locales={localesList} groupKey="degrees">
                <TextInput source="name" />
                <TextInput source="description" />
              </TranslatableInputs>
            </SimpleFormIterator>
          </ArrayInput>
          <ArrayInput source="majors">
            <SimpleFormIterator>
              <TranslatableInputs locales={localesList} groupKey="majors">
                <TextInput source="name" />
                <TextInput source="description" />
              </TranslatableInputs>
            </SimpleFormIterator>
          </ArrayInput>
          <ArrayInput source="media">
            <SimpleFormIterator>
              <ImageField source="url" label="Image" />
              <TextInput source="type" />
              <TextInput source="url" />
            </SimpleFormIterator>
          </ArrayInput>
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
          <ArrayInput source="scholarships">
            <SimpleFormIterator>
              <SelectInput source="type" choices={ScholarshipsSelect} />
              <TranslatableInputs locales={localesList} groupKey="scholarships">
                <TextInput source="name" />
              </TranslatableInputs>
              <TextInput source="url" />
            </SimpleFormIterator>
          </ArrayInput>
          <ArrayInput source="deadlines">
            <SimpleFormIterator>
              <DateInput source="date" />
              <TranslatableInputs locales={localesList} groupKey="deadlines">
                <TextInput source="name" />
              </TranslatableInputs>
            </SimpleFormIterator>
          </ArrayInput>

          <TextInput source="location.continent" />
          <TranslatableInputs locales={localesList} groupKey="location">
            <TextInput source="location.address" />
            <TextInput source="location.region" />
            <TextInput source="location.country" />
          </TranslatableInputs>
          <TextInput source="location.zipcode" />
          <TextInput source="contacts.website" />
          {/* <ContactDetails /> */}
          {/* <TextInput source="contacts.id" /> <TextInput source="users" /> */}
          <ImageInput
            source="picture"
            label="University picture"
            accept={{ "image/*": [".png", ".jpg", ".jpeg", ".gif"] }}
          >
            <ImageField source="src" title="title" />
          </ImageInput>
        </TabbedShowLayout>
      </SimpleForm>
    </Edit>
  );
};
