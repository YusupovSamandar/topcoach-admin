import {
  Button,
  List,
  useDataProvider,
  useNotify,
  useRefresh,
} from "react-admin";
import { useState, useEffect } from "react";
import {
  Box,
  Checkbox,
  ListItem,
  ListItemText,
  Modal,
  Pagination,
} from "@mui/material";
import { get } from "lodash";

interface GenericAddModalProps {
  open: boolean;
  onClose: () => void;
  sourceId: string;
  targetResource: string;
  onAddItem: (sourceId: string, targetIds: string[]) => Promise<void>;
  targetLabelField: string;
  queryKey?: string;
  additionalFilters?: { [key: string]: any };
}

export const AddItemModal = ({
  open,
  onClose,
  sourceId,
  targetResource,
  onAddItem,
  targetLabelField,
  queryKey,
  additionalFilters,
}: GenericAddModalProps) => {
  const [availableTargets, setAvailableTargets] = useState<any[]>([]);
  const [selectedTargetIds, setSelectedTargetIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalPage, setModalPage] = useState(1);
  const [modalPerPage, _setModalPerPage] = useState(200);
  const [modalTotal, setModalTotal] = useState(0);
  const dataProvider = useDataProvider();
  const notify = useNotify();
  const refresh = useRefresh();

  useEffect(() => {
    if (open && sourceId && targetResource) {
      const filter: any = { ...additionalFilters };
      if (searchTerm && queryKey) {
        filter[queryKey] = searchTerm;
      }
      dataProvider
        .getList(targetResource, {
          pagination: { page: modalPage, perPage: modalPerPage }, // Adjust as needed
          sort: { field: targetLabelField, order: "ASC" },
          filter: filter,
          // You might need a filter here to exclude already associated items
        })
        .then(({ data, total }) => {
          if (total !== undefined) {
            // Data providers might return total
            setModalTotal(total);
          } else {
            setModalTotal(data?.length);
          }
          setAvailableTargets(data);
          if (searchTerm) {
            // If there's a search, reset selection
            setSelectedTargetIds([]);
          }
          // setSelectedTargetIds([]);
        })
        .catch((error) => {
          notify(`Error fetching ${targetResource}`, { type: "error" });
          console.error(error);
        });
    } else {
      setAvailableTargets([]);
      setSelectedTargetIds([]);
      setSearchTerm("");
      setModalPage(1); // Reset page when modal closes
      setModalTotal(0);
    }
  }, [
    open,
    sourceId,
    targetResource,
    dataProvider,
    notify,
    targetLabelField,
    searchTerm,
    queryKey,
    modalPage, // Add as dependency
    modalPerPage,
  ]);

  const handleToggle = (value: string) => () => {
    const currentIndex = selectedTargetIds.indexOf(value);
    const newSelected = [...selectedTargetIds];

    if (currentIndex === -1) {
      newSelected.push(value);
    } else {
      newSelected.splice(currentIndex, 1);
    }

    setSelectedTargetIds(newSelected);
  };

  const handleSave = async () => {
    if (selectedTargetIds.length > 0 && sourceId) {
      try {
        await onAddItem(sourceId, selectedTargetIds);
        notify(`${targetResource} added successfully`, { type: "success" });
        onClose();
        refresh();
      } catch (error: any) {
        notify(`Error adding ${targetResource}`, {
          type: "error",
          message: error?.message,
        });
        console.error(error);
      }
    } else {
      notify(`Please select ${targetResource} to add`, { type: "warning" });
    }
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
    setModalPage(1);
  };

  const getLabel = (record: any) => {
    const value = get(record, targetLabelField);
    return typeof value === "string" ? value : record.id;
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      style={{
        alignItems: "center",
        alignContent: "center",
        justifyContent: "center",
        width: "100%",
        display: "flex",
      }}
    >
      <Box
        sx={{
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow: 24,
          p: 4,
          width: "90%",
          maxWidth: 600,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h3>Add {targetResource}</h3>
        {queryKey && (
          <input
            type="text"
            placeholder={`Search by ${queryKey}`}
            value={searchTerm}
            onChange={handleSearchChange}
            style={{
              width: "100%",
              padding: 10,
              marginBottom: 10,
              border: "1px solid #ccc",
              borderRadius: 12,
            }}
          />
        )}
        <div
          style={{
            overflowY: "auto",
            maxHeight: 400,
            width: 500,
          }}
        >
          <List resource={targetResource} pagination={false}>
            {availableTargets.map((target) => (
              <ListItem key={target.id} onClick={handleToggle(target.id)}>
                <Checkbox
                  checked={selectedTargetIds.includes(target.id)}
                  tabIndex={-1}
                  disableRipple
                />
                <ListItemText primary={getLabel(target)} />
              </ListItem>
            ))}
            {availableTargets.length === 0 && (
              <ListItem>No {targetResource} available.</ListItem>
            )}
          </List>
          {availableTargets.length > 0 &&
            modalTotal > modalPerPage && ( // Only show if there's more than one page
              <Pagination
                count={Math.ceil(modalTotal / modalPerPage)}
                page={modalPage}
                onChange={(_event, value) => setModalPage(value)}
                color="primary"
                style={{
                  marginTop: 16,
                  display: "flex",
                  justifyContent: "center",
                }}
              />
            )}
        </div>
        <div
          style={{
            marginTop: 16,
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
          }}
        >
          <Button onClick={onClose} label="Cancel" color="error" />
          <Button onClick={handleSave} color="primary" label="Save" />
        </div>
      </Box>
    </Modal>
  );
};
