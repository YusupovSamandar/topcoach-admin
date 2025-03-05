import { PropsWithChildren } from "react";
import { Datagrid, EditButton, WrapperField } from "react-admin";
import { ResourceValue } from "../../constants";

interface FieldProps extends PropsWithChildren {
  resource: ResourceValue;
  data: object;
  label: string;
  sort?: { field: string; order: "DESC" | "ASC" };
}
export const OneToOneField = ({
  resource,
  data,
  children,
  sort = { field: "id", order: "DESC" },
}: FieldProps) => {
  if (!data) return null;
  return (
    <Datagrid
      resource={resource}
      data={[data]}
      total={1}
      sort={sort}
      bulkActionButtons={false}
    >
      {children}
      {/* <WrapperField label="actions"> */}
      <EditButton resource={resource} record={data as any} />
      {/* </WrapperField> */}
    </Datagrid>
  );
};
