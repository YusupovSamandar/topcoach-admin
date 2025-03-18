import { Show, SimpleShowLayout, TextField } from "react-admin";

export const TokenShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="refreshToken" />
      <TextField source="googleAccess" />
      <TextField source="googleRefresh" />
    </SimpleShowLayout>
  </Show>
);
