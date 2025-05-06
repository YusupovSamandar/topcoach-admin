import { Button, useListContext, useNotify, useRefresh } from "react-admin";
import DeleteIcon from "@mui/icons-material/Delete";
import { useCallback } from "react";

export type ColorType =
  | "success"
  | "info"
  | "warning"
  | "error"
  | "inherit"
  | "primary"
  | "secondary";

interface BulkActionButtonGenericProps {
  onBulkAction: (ids: string[]) => Promise<void>; // Your custom API call function
  successMessage?: string;
  confirmTitle?: string;
  confirmContent?: string;
  label?: string; // Optional label for the button
  icon?: React.ReactElement; // Optional icon for the button
  color?: ColorType;
}

export const BulkActionButton = ({
  onBulkAction,
  successMessage = "Action completed successfully",
  confirmTitle = "Confirmation",
  confirmContent = "Are you sure you want to proceed with this action?",
  label = "Perform Bulk Action",
  icon = <DeleteIcon />,
  color,
}: BulkActionButtonGenericProps) => {
  const { selectedIds, onSelect } = useListContext();
  const notify = useNotify();
  const refresh = useRefresh();
  console.log("selectedIds", selectedIds);
  const handleClick = useCallback(async () => {
    if (selectedIds.length > 0) {
      if (window.confirm(`${confirmTitle}\n\n${confirmContent}`)) {
        try {
          await onBulkAction(selectedIds);
          notify(successMessage, { type: "success" });
          onSelect([]);
          refresh();
        } catch (error: any) {
          notify("Error during action", {
            type: "error",
            message: error?.message,
          });
        }
      }
    } else {
      notify("Please select items first", { type: "warning" });
    }
  }, [
    selectedIds,
    onSelect,
    notify,
    refresh,
    onBulkAction,
    successMessage,
    confirmTitle,
    confirmContent,
  ]);

  return (
    <Button
      label={label}
      onClick={handleClick}
      disabled={selectedIds.length === 0}
      endIcon={icon}
      color={color}
    />
  );
};
