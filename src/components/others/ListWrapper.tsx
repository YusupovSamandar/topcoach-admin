import { PropsWithChildren, ReactElement } from "react";
import { ResourceFilterType } from "../../configs/types";
import {
  DatagridConfigurable,
  EditButton,
  List,
  ShowButton,
  WrapperField,
} from "react-admin";
import { ListActions } from "./ListActions";

interface Props<T> extends PropsWithChildren {
  filters?: ResourceFilterType<T>;
}
export function ListWrapper<T>({ filters, children }: Props<T>) {
  const listFilters = Object.values(filters ?? []) as ReactElement[];
  return (
    <List actions={<ListActions />} filters={listFilters}>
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
