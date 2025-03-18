import { Show, SimpleShowLayout, TextField } from "react-admin";

export const ResetPwShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="token" />
    </SimpleShowLayout>
  </Show>
);
