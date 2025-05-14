import { PropsWithChildren, useEffect, useState } from "react";
import {
  Create,
  SimpleForm,
  RedirectionSideEffect, // Import the correct type
} from "react-admin";
import { useLocation } from "react-router-dom";

// Define a more specific type for the redirect function if you intend to use it
// This matches the RedirectToFunction type more closely, though we are not using all params here.

function CreateWrapper({ children }: PropsWithChildren) {
  const location = useLocation();
  const [defaultValues, setDefaultValues] = useState<any>({});
  // Use the RedirectionSideEffect type for redirectUrl
  const [redirectUrl, setRedirectUrl] = useState<RedirectionSideEffect>("show"); // Default redirect

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const newDefaultValues: { [key: string]: any } = {};
    let hasDefaultValues = false;
    let returnToParam: string | null = null;

    for (const [key, value] of params.entries()) {
      if (key === "returnTo") {
        returnToParam = decodeURIComponent(value);
      } else {
        newDefaultValues[key] = { id: value };
        hasDefaultValues = true;
      }
    }

    if (returnToParam) {
      // If returnTo is a string path, set it directly.
      // If you need to construct it based on the created record,
      // you would need a more complex setup or a different convention
      // for the returnTo parameter. For simplicity, we assume returnTo is a direct path.
      setRedirectUrl(returnToParam);
    } else {
      // If no returnTo param, set to default (e.g., "show" or "list")
      setRedirectUrl("show"); // Or your preferred default
    }

    if (hasDefaultValues) {
      setDefaultValues(newDefaultValues);
    } else {
      setDefaultValues({});
    }
  }, [location.search]);

  return (
    <Create redirect={redirectUrl}>
      <SimpleForm defaultValues={defaultValues}>{children}</SimpleForm>
    </Create>
  );
}

export default CreateWrapper;
