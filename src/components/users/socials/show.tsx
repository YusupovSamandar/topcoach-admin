import { Show, SimpleShowLayout, TextField } from "react-admin";

export const SocialShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="instagram" />
      <TextField source="facebook" />
      <TextField source="twitter" />
      <TextField source="whatsapp" />
      <TextField source="telegram" />
    </SimpleShowLayout>
  </Show>
);
