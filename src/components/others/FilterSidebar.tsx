import { Card, CardContent } from "@mui/material";
import { FilterListSection, FilterLiveForm } from "react-admin";
import { formatLabel } from "../../utils/formatLabel";
import { ReactNode } from "react";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { ResourceFilterType } from "../../configs/types";

interface Props<T> {
  resourceFilters: ResourceFilterType<T>;
}
export function FilterSidebar<T>({ resourceFilters }: Props<T>) {
  return (
    <Card sx={{ mr: 2, ml: 1, mt: 5, width: 200 }}>
      <CardContent>
        {Object.entries<ReactNode>(resourceFilters).map(([key, component]) => (
          <FilterListSection
            key={key}
            label={formatLabel(key)}
            sx={{ maxWidth: 150 }}
            icon={<FilterAltIcon />}
          >
            <FilterLiveForm>{component}</FilterLiveForm>
          </FilterListSection>
        ))}
      </CardContent>
    </Card>
  );
}
