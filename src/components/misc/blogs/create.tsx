import {
  ArrayInput,
  BooleanInput,
  Create,
  DateInput,
  ImageField,
  ImageInput,
  required,
  SelectArrayInput,
  SelectInput,
  SimpleFormIterator,
  TabbedForm,
  TextInput,
  TranslatableInputs,
} from "react-admin";
import { localesList } from "../../../constants";
import { MediaTagsSelect, MediaTypeSelect } from "../../users/constants";
import { CreateRichTextInput } from "../../others/fields/createRichText";

export const BlogCreate = () => {
  return (
    <Create redirect="show">
      <TabbedForm syncWithLocation={false}>
        <TabbedForm.Tab label="Basics">
          <TranslatableInputs
            locales={localesList}
            // groupKey="translatableFields"
          >
            <TextInput source="title" validate={required()} />
            <TextInput source="subtitle" />
          </TranslatableInputs>
          <TextInput source="author" validate={required()} />
          <BooleanInput source="showOnHomePage" />
          <DateInput source="publishedDate" />
        </TabbedForm.Tab>
        <TabbedForm.Tab label="Content">
          <CreateRichTextInput source="content" />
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
    </Create>
  );
};
