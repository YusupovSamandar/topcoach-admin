import { PropsWithChildren } from "react";
import { ArrayField, Datagrid, EditButton, useRedirect } from "react-admin";

interface Props {
  source: string;
  resource: string;
  emptyText?: string;
  filter?: any; // This won't be used on Datagrid directly
}
export const ManyToOneList = ({
  source,
  resource,
  children,
  emptyText = "No data",
  filter, // We'll keep this for now, though it's not used with Datagrid
}: PropsWithChildren<Props>) => {
  const redirect = useRedirect();
  return (
    <ArrayField
      filter={filter}
      source={source}
      resource={resource}
      emptyText={emptyText}
    >
      <Datagrid
        empty={<span>{emptyText}</span>}
        rowClick={(_id, _resource: string, record) => {
          redirect("show", resource, record.id, {}, { record });
          return false;
        }}
      >
        {children}
        <EditButton resource={resource} />
      </Datagrid>
    </ArrayField>
  );
};
