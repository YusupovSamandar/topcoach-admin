import {
  Show,
  SimpleShowLayout,
  TextField,
  useGetOne,
  useGetRecordId,
} from "react-admin";
import { OneToOneField } from "../../others/OneToOneField";
import { ResourceNames } from "../../../constants";

export const ContactShow = () => {
  const contactId = useGetRecordId();
  const {
    data: contact,
    isPending,
    error,
  } = useGetOne(ResourceNames.contacts, { id: contactId as string });
  if (isPending || error) return null;

  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="website" />
        <TextField source="emails" />
        <TextField source="phoneNumbers" />
        <OneToOneField
          label="Socials"
          resource={ResourceNames.socials}
          data={contact.socials}
        >
          <TextField source="instagram" />
          <TextField source="facebook" />
          <TextField source="twitter" />
          <TextField source="whatsapp" />
          <TextField source="telegram" />
        </OneToOneField>
      </SimpleShowLayout>
    </Show>
  );
};
