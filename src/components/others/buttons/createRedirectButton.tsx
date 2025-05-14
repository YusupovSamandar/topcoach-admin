import { Button, Identifier } from "react-admin";
import { Link } from "react-router";
import AddIcon from "@mui/icons-material/Add";
import { useLocation } from "react-router-dom"; // Added useLocation hook

interface Props {
  source: string;
  referenceKey: string;
  referenceId: Identifier;
}

function CreateRedirectButton({ source, referenceId, referenceKey }: Props) {
  const location = useLocation(); // Use the hook to get the current location
  const currentPath = location.pathname + location.search;

  return (
    <Link
      to={`/${source}/create/?${referenceKey}=${referenceId}&returnTo=${encodeURIComponent(currentPath)}`}
    >
      <Button endIcon={<AddIcon />} label={`Create ${source}`} />
    </Link>
  );
}

export default CreateRedirectButton;
