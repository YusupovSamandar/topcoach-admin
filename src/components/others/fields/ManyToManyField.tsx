import React from "react";
import { Chip, Box } from "@mui/material";

type ManyToManyFieldProps = {
  label: string;
  data: any[];
  labelKey?: string;
};

// Utility function to resolve nested keys
const getNestedValue = (obj: any, path: string) => {
  return path.split(".").reduce((acc, key) => acc?.[key], obj);
};

const ManyToManyField: React.FC<ManyToManyFieldProps> = ({
  data,
  labelKey = "id",
}) => {
  if (!data || !Array.isArray(data)) {
    return null;
  }
  return (
    <Box display="flex" gap={1} flexWrap="wrap">
      {data.map((item, index) => (
        <Chip
          key={index}
          label={getNestedValue(item, labelKey) || `Missing ${labelKey}`}
          variant="outlined"
        />
      ))}
    </Box>
  );
};

export default ManyToManyField;
