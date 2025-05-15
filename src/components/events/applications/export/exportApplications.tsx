import CloseIcon from "@mui/icons-material/Close";
import DownloadIcon from "@mui/icons-material/Download";
import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  CircularProgress,
  Divider,
  IconButton,
  InputAdornment,
  List,
  ListItemButton,
  ListItemText,
  Modal,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { Button } from "react-admin";
import { useExport } from "./useExport";

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
}

const modalStyle = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  maxWidth: "90%",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

function ExportApplicationsModal({ open, onClose }: ExportModalProps) {
  const {
    filteredEvents,
    selectedEvent,
    loading,
    searchTerm,
    handleSelectEvent,
    handleSearchChange,
    handleExport,
    isExportLoading,
  } = useExport({ onClose, open });
  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography variant="h6" component="h2">
            Export Applications
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        <TextField
          fullWidth
          label="Search events"
          variant="outlined"
          value={searchTerm}
          onChange={handleSearchChange}
          sx={{ mb: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />

        <Paper
          variant="outlined"
          sx={{
            height: 300,
            overflow: "auto",
            mb: 3,
            position: "relative",
          }}
        >
          {loading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100%",
              }}
            >
              <CircularProgress size={40} />
            </Box>
          ) : filteredEvents.length > 0 ? (
            <List dense disablePadding>
              {filteredEvents.map((event, index) => (
                <React.Fragment key={event.id}>
                  <ListItemButton
                    selected={selectedEvent === event.id}
                    onClick={() => handleSelectEvent(event.id)}
                    sx={{
                      py: 1.5,
                      bgcolor:
                        selectedEvent === event.id ? "primary.50" : "inherit",
                      "&:hover": {
                        bgcolor:
                          selectedEvent === event.id
                            ? "primary.100"
                            : "action.hover",
                      },
                    }}
                  >
                    <ListItemText
                      primary={event.title?.en || event.id}
                      secondary={new Date(event.createdAt).toLocaleDateString()}
                    />
                  </ListItemButton>
                  {index < filteredEvents.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          ) : (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100%",
              }}
            >
              <Typography variant="body2" color="text.secondary">
                No matching events found
              </Typography>
            </Box>
          )}
        </Paper>

        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button
            loading={isExportLoading}
            variant="contained"
            disabled={!selectedEvent}
            label="Export"
            endIcon={<DownloadIcon />}
            onClick={handleExport}
          />
        </Box>
      </Box>
    </Modal>
  );
}

// Wrapper component that shows the button to open the modal
function ExportApplications() {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <Button
        label="Export Applications"
        endIcon={<DownloadIcon />}
        onClick={handleOpen}
      />
      <ExportApplicationsModal open={open} onClose={handleClose} />
    </>
  );
}

export default ExportApplications;
