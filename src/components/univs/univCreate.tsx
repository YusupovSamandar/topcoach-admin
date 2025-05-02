import {
  ArrayInput,
  Create,
  ImageField,
  ImageInput,
  required,
  SelectInput,
  SimpleFormIterator,
  TabbedForm,
  TextArrayInput,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../constants";
import { RichTextInput } from "../others/fields/RichTextInput";
import { ContinentsSelect, MediaTypeSelect } from "../users/constants";

export const UnivCreate = () => {
  // const recordId = useGetRecordId();
  // const [update, { isPending }] = useUpdate();
  return (
    <Create>
      <TabbedForm syncWithLocation={false}>
        <TabbedForm.Tab label="Basics">
          <TranslatableInputs locales={localesList} groupKey="Info-fields">
            <TextInput source="name" validate={required()} />
            <TextInput source="description" />
            <TextInput source="summary" type="textarea" />
            <TextInput source="notes" />
          </TranslatableInputs>
          <TextInput source="establishedIn" validate={required()} />
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Content">
          <RichTextInput
            source="content"
            label="University Content"
            resource="universities" // Add this line to specify the resource
          />
        </TabbedForm.Tab>
        {/* <TabbedForm.Tab label="Application fees">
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
        </TabbedForm.Tab> */}
        {/* <TabbedForm.Tab label="Rankings">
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
          <CustomManyToManyInput
            source="degrees"
            reference={TABLE_NAMES.Degrees}
            label="University Degrees"
          />
        </TabbedForm.Tab> */}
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
              <SelectInput source="type" choices={MediaTypeSelect} />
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
        {/* <TabbedForm.Tab label="Required exams">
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
        </TabbedForm.Tab> */}
        <TabbedForm.Tab label="Location">
          <SelectInput
            source="location.continent"
            validate={required()}
            choices={ContinentsSelect}
          />
          {/* <TextInput source="location.continent" validate={required()} /> */}
          <TranslatableInputs locales={localesList} groupKey="location">
            <TextInput source="location.address" />
            <TextInput source="location.region" />
            <TextInput source="location.country" validate={required()} />
          </TranslatableInputs>
          <TextInput source="location.zipcode" />
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Contacts">
          <TextArrayInput source="contacts.phoneNumbers" />
          <TextArrayInput source="contacts.emails" validate={required()} />
          <TextInput source="socials.linkedin" />
          <TextInput source="socials.facebook" />
          <TextInput source="socials.instagram" />
          <TextInput source="socials.telegram" />
          <TextInput source="socials.twitter" />
          <TextInput source="socials.whatsapp" />
          <TextInput source="contacts.website" validate={required()} />
        </TabbedForm.Tab>

        {/* <ContactDetails /> */}
        {/* <TextInput source="contacts.id" /> <TextInput source="users" /> */}
      </TabbedForm>
    </Create>
  );
};
