import {
  ImageField,
  SelectField,
  Show,
  SimpleShowLayout,
  TextField,
  UrlField,
} from "react-admin";
import { MediaTypeSelect } from "../../users/constants";
export const MediaShow = () => (
  <Show>
    <SimpleShowLayout>
      <UrlField source="url" />
      <SelectField source="type" choices={MediaTypeSelect} />
      <TextField source="tags" />
      <ImageField source="url" label={"Media"} />
    </SimpleShowLayout>
  </Show>
);
