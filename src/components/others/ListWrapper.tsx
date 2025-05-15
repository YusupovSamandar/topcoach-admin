import { PropsWithChildren, ReactElement } from "react";
import { ResourceFilterType } from "../../configs/types";
import {
  DatagridConfigurable,
  EditButton,
  List,
  ShowButton,
  TextInput,
  WrapperField,
} from "react-admin";
import { ListActions } from "./ListActions";

interface Props<T> extends PropsWithChildren {
  filters?: ResourceFilterType<T>;
  noCreate?: boolean;
  CustomExport?: React.FC<any>;
}
export function ListWrapper<T>({
  filters,
  children,
  noCreate = false,
  CustomExport,
}: Props<T>) {
  const listFilters = Object.values(
    filters ?? [<TextInput label="Id" source="id" key={"id"} />],
  ) as ReactElement[];
  return (
    <List
      actions={<ListActions noCreate={noCreate} CustomExport={CustomExport} />}
      filters={listFilters}
    >
      <DatagridConfigurable>
        {children}
        <WrapperField label="Actions">
          <EditButton />
          <ShowButton />
        </WrapperField>
      </DatagridConfigurable>
    </List>
  );
}
