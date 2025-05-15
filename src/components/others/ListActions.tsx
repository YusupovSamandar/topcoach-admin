import {
  CreateButton,
  ExportButton,
  FilterButton,
  SelectColumnsButton,
  TopToolbar,
} from "react-admin";

export const ListActions = ({
  noCreate = false,
  CustomExport,
}: {
  noCreate?: boolean;
  CustomExport?: React.FC<any>;
}) => (
  <TopToolbar>
    <SelectColumnsButton />
    <FilterButton />
    {noCreate ? null : <CreateButton />}
    {CustomExport ? <CustomExport /> : <ExportButton />}
  </TopToolbar>
);
