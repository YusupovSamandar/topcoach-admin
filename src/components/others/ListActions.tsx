import {
  CreateButton,
  ExportButton,
  FilterButton,
  SelectColumnsButton,
  TopToolbar,
} from "react-admin";

export const ListActions = ({ noCreate = false }: { noCreate?: boolean }) => (
  <TopToolbar>
    <SelectColumnsButton />
    <FilterButton />
    {noCreate ? null : <CreateButton />}
    <ExportButton />
  </TopToolbar>
);
