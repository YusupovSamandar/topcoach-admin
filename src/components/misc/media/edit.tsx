import { Edit, SelectInput, SimpleForm, TextInput } from "react-admin";
import { MediaEnum } from "../../../api/Api";
import { MediaTypeSelect } from "../../users/constants";
export const MediaEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="url" />
      <TextInput source="tags" />
      <SelectInput
        source="type"
        choices={MediaTypeSelect}
        defaultValue={MediaEnum.Image}
      />
    </SimpleForm>
  </Edit>
);
