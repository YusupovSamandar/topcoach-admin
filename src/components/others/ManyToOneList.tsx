import { PropsWithChildren } from "react";
import { ArrayField, Datagrid, EditButton, useRedirect } from "react-admin";

interface Props {
  source: string;
  resource: string;
  emptyText?: string;
}
export const ManyToOneList = ({
  source,
  resource,
  children,
  emptyText = "No data",
}: PropsWithChildren<Props>) => {
  const redirect = useRedirect();
  return (
    <ArrayField source={source} resource={resource} emptyText={emptyText}>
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
