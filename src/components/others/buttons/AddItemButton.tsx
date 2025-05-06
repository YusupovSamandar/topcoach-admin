import { Button, useRecordContext } from "react-admin";
import AddIcon from "@mui/icons-material/Add";
import { useState } from "react";
import { AddItemModal } from "./AddItemModal";

interface GenericAddItemsButtonProps {
  targetResource: string; // The resource to select from (e.g., 'majors', 'universities')
  labelPrefix?: string; // Optional prefix for the button label (e.g., 'Add')
  onAddItem: (sourceId: string, targetIds: string[]) => Promise<any>; // Your custom API call
  targetLabelField?: string; // Field to display in the list (defaults to 'name.en' or 'name')
  queryKey?: string;
  additionalFilters?: { [key: string]: any };
}

export const AddItemButton = ({
  targetResource,
  labelPrefix = "Add",
  onAddItem,
  targetLabelField = "name.en",
  queryKey,
  additionalFilters,
}: GenericAddItemsButtonProps) => {
  const [open, setOpen] = useState(false);
  const record = useRecordContext(); // Get the current source record

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!record?.id) {
    return null;
  }

  return (
    <>
      <Button
        onClick={handleOpen}
        endIcon={<AddIcon />}
        label={`${labelPrefix} ${targetResource}`}
      />
      <AddItemModal
        open={open}
        onClose={handleClose}
        sourceId={record.id as any}
        targetResource={targetResource}
        onAddItem={onAddItem}
        targetLabelField={targetLabelField}
        queryKey={queryKey}
        additionalFilters={additionalFilters}
      />
    </>
  );
};
