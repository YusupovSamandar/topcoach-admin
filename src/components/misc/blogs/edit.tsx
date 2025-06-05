import {
  ArrayInput,
  BooleanInput,
  DateInput,
  Edit,
  ImageField,
  ImageInput,
  SelectArrayInput,
  SelectInput,
  SimpleFormIterator,
  TabbedForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { TABLE_NAMES } from "../../../api/Api";
import { localesList } from "../../../constants";
import { RichTextInput } from "../../others/fields/RichTextInput";
import { MediaTagsSelect, MediaTypeSelect } from "../../users/constants";

export const BlogEdit = () => {
  return (
    <Edit redirect="show">
      <TabbedForm syncWithLocation={false}>
        <TabbedForm.Tab label="Basics">
          <TextInput source="id" readOnly />
          <DateInput source="createdAt" readOnly />
          <DateInput source="updatedAt" readOnly />
          <TextInput source="author" />
          <TranslatableInputs
            locales={localesList}
            groupKey="translatableFields"
          >
            <TextInput source="title" />
            <TextInput source="subtitle" />
          </TranslatableInputs>
          <BooleanInput source="showOnHomePage" />

          <DateInput source="publishedDate" />
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Content">
          <RichTextInput
            source="content"
            resource={TABLE_NAMES.Blogs} // Add this line to specify the resource
          />
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Media">
          <ArrayInput source="media">
            <SimpleFormIterator>
              <ImageField source="url" label="Image" />
              <SelectInput source="type" choices={MediaTypeSelect} />
              <SelectArrayInput
                helperText="depending on what you choose, it may vary how it is displayed in the website"
                source="tags"
                choices={MediaTagsSelect}
              />
              <TextInput source="url" readOnly required />
            </SimpleFormIterator>
          </ArrayInput>
          <ImageInput
            source="picture"
            label="Blog picture"
            accept={{ "image/*": [".png", ".jpg", ".jpeg", ".gif"] }}
            multiple
          >
            <ImageField source="src" title="title" />
          </ImageInput>
        </TabbedForm.Tab>
      </TabbedForm>
    </Edit>
  );
};
