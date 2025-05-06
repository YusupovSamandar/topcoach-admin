import React from "react";
import { Chip, Box } from "@mui/material";
import { useRedirect } from "react-admin";

type ManyToManyFieldProps = {
  label: string;
  data: any[];
  labelKey?: string;
  resource?: string;
};

// Utility function to resolve nested keys
const getNestedValue = (obj: any, path: string) => {
  return path.split(".").reduce((acc, key) => acc?.[key], obj);
};

const ManyToManyField: React.FC<ManyToManyFieldProps> = ({
  data,
  labelKey = "id",
  resource,
}) => {
  const redirect = useRedirect();
  if (!data || !Array.isArray(data)) {
    return null;
  }
  return (
    <Box display="flex" gap={1} flexWrap="wrap">
      {data.map((item, index) => (
        <Chip
          key={index}
          clickable={!!resource}
          onClick={() => {
            if (!!resource) {
              redirect("show", resource, item.id, {}, { record: item });
            }
            return false;
          }}
          label={getNestedValue(item, labelKey) || `Missing ${labelKey}`}
          variant="outlined"
        />
      ))}
    </Box>
  );
};

export default ManyToManyField;
