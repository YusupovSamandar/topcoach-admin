import { PropsWithChildren } from "react";
import {
  ArrayField,
  BulkActionsToolbar,
  Datagrid,
  EditButton,
  Identifier,
  SelectAllButton,
  useRedirect,
} from "react-admin";
import { BulkActionButton, ColorType } from "./buttons/BulkActionButton";
import CreateRedirectButton from "./buttons/createRedirectButton";

interface Props {
  source: string;
  resource: string;
  record?: any;
  emptyText?: string;
  filter?: any; // This won't be used on Datagrid directly
  bulkRemoveOptions?: {
    onBulkRemove: (ids: string[]) => Promise<any>;
    label?: string;
    successMessage?: string;
    confirmTitle?: string;
    confirmContent?: string;
    key: string;
    color?: ColorType;
    icon?: React.ReactElement;
  };
  create?: {
    source: string;
    referenceKey: string;
    referenceId: Identifier;
  };
}

export const ManyToOneList = ({
  source,
  resource,
  record,
  children,
  emptyText = "No data",
  filter, // We'll keep this for now, though it's not used with Datagrid
  bulkRemoveOptions,
  create,
}: PropsWithChildren<Props>) => {
  const redirect = useRedirect();

  const ToolBar = bulkRemoveOptions?.key ? (
    <BulkActionsToolbar
      selectAllButton={<SelectAllButton label="Select all records" />}
    >
      <BulkActionButton
        {...bulkRemoveOptions}
        onBulkAction={bulkRemoveOptions.onBulkRemove}
        key={bulkRemoveOptions.key}
      />
    </BulkActionsToolbar>
  ) : undefined;

  return (
    <div>
      <ArrayField
        filter={filter}
        source={source}
        resource={resource}
        emptyText={emptyText}
        record={record}
      >
        <Datagrid
          resource={resource}
          bulkActionsToolbar={ToolBar}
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
      {create && (
        <CreateRedirectButton
          referenceId={create.referenceId}
          referenceKey={create.referenceKey}
          source={create.source}
        />
      )}
    </div>
  );
};
