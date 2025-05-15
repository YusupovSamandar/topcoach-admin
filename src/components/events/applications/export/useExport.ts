import { useState, useEffect, useCallback } from "react";
import { useDataProvider } from "react-admin";
import { TABLE_NAMES } from "../../../../api/Api";
import debounce from "lodash/debounce";
import { ApiClient } from "../../../../api/client";
import * as XLSX from "xlsx";

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
}

export const useExport = ({ onClose, open }: ExportModalProps) => {
  const [events, setEvents] = useState<any[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<any[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const dataProvider = useDataProvider();
  const [isExportLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (open) {
      fetchEvents();
    } else {
      setSelectedEvent(null);
      setSearchTerm("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, dataProvider]);

  const fetchEvents = async (search = "") => {
    try {
      setLoading(true);
      const filter = search ? { title: search } : {};
      const { data } = await dataProvider.getList(TABLE_NAMES.Events, {
        pagination: { page: 1, perPage: 20 },
        sort: { field: "createdAt", order: "DESC" },
        filter,
      });
      setEvents(data);
      setFilteredEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(
    debounce((term: string) => {
      fetchEvents(term.trim());
    }, 300),
    [dataProvider],
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTerm = e.target.value;
    setSearchTerm(newTerm);
    debouncedSearch(newTerm);
  };

  const handleSelectEvent = (eventId: string) => {
    setSelectedEvent(eventId);
  };

  const handleExport = async () => {
    if (selectedEvent) {
      try {
        setIsLoading(true);
        console.log(`Exporting applications for event ${selectedEvent}`);

        // Get the event data to include in filename
        const selectedEventData = events.find(
          (event) => event.id === selectedEvent,
        );
        const eventName = selectedEventData?.title?.en || selectedEvent;

        // Get export data from API
        const { data, status } =
          await ApiClient.admin.applicationsExport(selectedEvent);

        if ((data as any) && status === 200) {
          const { postgradApplications, undergradApplications } = data as any;

          // Create a new workbook
          const workbook = XLSX.utils.book_new();

          // Process each application type
          if (undergradApplications && undergradApplications.length > 0) {
            const processedUndergradData = processApplicationData(
              undergradApplications,
            );
            const undergradWorksheet = XLSX.utils.json_to_sheet(
              processedUndergradData,
            );

            // Apply formatting to the worksheet
            applyWorksheetFormatting(
              undergradWorksheet,
              processedUndergradData,
            );

            XLSX.utils.book_append_sheet(
              workbook,
              undergradWorksheet,
              "Undergraduate",
            );
          }

          if (postgradApplications && postgradApplications.length > 0) {
            const processedPostgradData =
              processApplicationData(postgradApplications);
            const postgradWorksheet = XLSX.utils.json_to_sheet(
              processedPostgradData,
            );

            // Apply formatting to the worksheet
            applyWorksheetFormatting(postgradWorksheet, processedPostgradData);

            XLSX.utils.book_append_sheet(
              workbook,
              postgradWorksheet,
              "Postgraduate",
            );
          }

          // Generate Excel file
          const excelBuffer = XLSX.write(workbook, {
            bookType: "xlsx",
            type: "array",
          });

          // Convert to Blob and trigger download
          const blob = new Blob([excelBuffer], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          });

          const date = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
          const fileName = `applications_${eventName.replace(/\s+/g, "_")}_${date}.xlsx`;

          const url = window.URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", fileName);
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);

          console.log("Export completed successfully");
        } else {
          console.error("Export failed - API returned:", status);
        }
      } catch (error) {
        console.error("Error during export:", error);
      } finally {
        setIsLoading(false);
        onClose();
      }
    }
  };

  /**
   * Apply formatting to worksheet to improve readability
   * @param worksheet XLSX worksheet
   * @param data Processed application data
   */
  const applyWorksheetFormatting = (worksheet: any, data: any) => {
    if (!data || data.length === 0) return;

    // Get all column names from the first row
    const columnNames = Object.keys(data[0]);

    // Convert column names to Excel column letters (A, B, C, etc.)
    const columnWidths: any = {};

    // Set column widths based on content type
    columnNames.forEach((colName, index) => {
      const colLetter = XLSX.utils.encode_col(index);

      // Determine column width based on column name prefix
      if (colName.startsWith("Essay: ")) {
        // Essay columns - wide columns for content (about 100 characters)
        columnWidths[colLetter] = { width: 80 };
      } else if (colName.startsWith("AI Review - ")) {
        // AI review columns - wide columns for content
        columnWidths[colLetter] = { width: 80 };
      } else if (colName.startsWith("Q: ")) {
        // Question columns - medium width for form responses
        columnWidths[colLetter] = { width: 40 };
      } else {
        // Basic columns - standard width based on content
        // Calculate width based on column name length and data
        let maxWidth = colName.length;

        // Sample a few rows to estimate width needed
        const sampleSize = Math.min(data.length, 10);
        for (let i = 0; i < sampleSize; i++) {
          const cellValue = data[i][colName];
          if (cellValue) {
            const valueLength = String(cellValue).length;
            maxWidth = Math.max(maxWidth, Math.min(valueLength, 30)); // Cap at 30 to prevent excessively wide columns
          }
        }

        columnWidths[colLetter] = { width: maxWidth + 2 }; // Add padding
      }
    });

    // Apply column widths to worksheet
    worksheet["!cols"] = columnNames.map((_, index) => {
      const colLetter = XLSX.utils.encode_col(index);
      return columnWidths[colLetter];
    });

    // Enable text wrapping for all cells to make long content more readable
    // This requires defining cell styles
    if (!worksheet["!rows"]) worksheet["!rows"] = [];

    // Set default row height to accommodate wrapped text
    for (let i = 0; i < data.length + 1; i++) {
      // +1 for header row
      worksheet["!rows"][i] = { hpt: 30 }; // Default height for normal rows (30 point height)
    }

    // Apply text wrap styling to cells with long content
    const range = XLSX.utils.decode_range(worksheet["!ref"]);
    for (let R = range.s.r; R <= range.e.r; R++) {
      for (let C = range.s.c; C <= range.e.c; C++) {
        const cell_address = XLSX.utils.encode_cell({ r: R, c: C });
        const cell = worksheet[cell_address];

        if (!cell) continue;

        // If the cell is in a column that contains essays or AI reviews
        const colLetter = XLSX.utils.encode_col(C);
        void colLetter;
        const colName = columnNames[C];

        if (!cell.s) cell.s = {}; // Ensure style object exists

        // Apply text wrapping to all cells
        cell.s.alignment = { wrapText: true, vertical: "top" };

        // For header row (make bold and add background)
        if (R === 0) {
          cell.s.font = { bold: true };
          cell.s.fill = { fgColor: { rgb: "EEEEEE" } }; // Light gray background
          worksheet["!rows"][0] = { hpt: 25 }; // Header row height
        }

        // For essay and AI review columns, set row heights higher
        if (
          colName?.startsWith("Essay: ") ||
          colName?.startsWith("AI Review - ")
        ) {
          const rowIndex = R;
          if (!worksheet["!rows"][rowIndex]) worksheet["!rows"][rowIndex] = {};
          worksheet["!rows"][rowIndex].hpt = Math.max(
            worksheet["!rows"][rowIndex].hpt || 0,
            75,
          ); // Higher rows for essay content
        }
      }
    }
  };

  /**
   * Process application data to make additionalFormResponses more readable in Excel
   * @param applications Array of application objects
   * @returns Processed application data with flattened form responses
   */
  const processApplicationData = (applications: any) => {
    if (!applications || applications.length === 0) return [];

    // First pass: Collect all unique question labels and essay titles across all applications
    const allQuestionLabels = new Set();
    const allEssayTitles = new Set();

    applications.forEach((application: any) => {
      // Process form responses to collect unique question labels
      if (
        application.additionalFormResponses &&
        Array.isArray(application.additionalFormResponses)
      ) {
        application.additionalFormResponses.forEach((response: any) => {
          if (
            response.additionalEventForm &&
            response.additionalEventForm.label
          ) {
            // Use the English version of the label, or fallback to another available language
            const labelObj = response.additionalEventForm.label;
            const labelText =
              labelObj.en ||
              Object.values(labelObj)[0] || // Fallback to first available language
              "Unnamed Question";
            allQuestionLabels.add(labelText);
          }
        });
      }

      // Process userEssays to collect unique essay titles
      if (application.useressays && Array.isArray(application.useressays)) {
        application.useressays.forEach((essayItem: any) => {
          if (essayItem.essay && essayItem.essay.title) {
            // For essay titles, they appear to be simple strings based on your example
            const title = essayItem.essay.title;
            allEssayTitles.add(title);
          }
        });
      }
    });

    // Convert labels and titles to arrays and sort alphabetically for consistent column order
    const questionLabels = Array.from(allQuestionLabels).sort();
    const essayTitles = Array.from(allEssayTitles).sort();

    // Second pass: Create processed data with flattened structure
    return applications.map((application: any) => {
      // Create a new object for this application with basic properties
      const processedApplication = { ...application };

      // Extract email from user object and add as a direct property
      if (application.user && application.user.email) {
        processedApplication.email = application.user.email;
        delete processedApplication.user; // Remove the user object to avoid duplication
      }

      // Process form responses
      // Remove the original additionalFormResponses array to avoid duplication
      delete processedApplication.additionalFormResponses;
      delete processedApplication.user;

      // Create a map for quick lookup of responses by label
      const responsesByLabel: any = {};

      if (
        application.additionalFormResponses &&
        Array.isArray(application.additionalFormResponses)
      ) {
        application.additionalFormResponses.forEach((response: any) => {
          if (
            response.additionalEventForm &&
            response.additionalEventForm.label
          ) {
            // Extract the English version of the label
            const labelObj = response.additionalEventForm.label;
            const labelText =
              labelObj.en || Object.values(labelObj)[0] || "Unnamed Question";

            // Determine the answer based on what's available
            let answer = "";
            if (response.multipleValues && response.multipleValues.length > 0) {
              answer = response.multipleValues.join(", ");
            } else if (
              response.value !== undefined &&
              response.value !== null
            ) {
              answer = response.value;
            }

            responsesByLabel[labelText] = answer;
          }
        });
      }

      // Add form responses as columns
      questionLabels.forEach((labelText: any) => {
        const columnName = `Q: ${labelText}`;
        processedApplication[columnName] = responsesByLabel[labelText] || "";
      });

      // Process useressays (corrected variable name)
      // Remove the original useressays array to avoid duplication
      const essaysData = application.useressays || [];
      delete processedApplication.useressays;

      // Create maps for quick lookup of essay content and AI review by title
      const essayContentByTitle: any = {};
      const essayAIReviewByTitle: any = {};

      essaysData.forEach((essayItem: any) => {
        if (essayItem.essay && essayItem.essay.title) {
          // Extract essay title (appears to be a simple string in your example)
          const titleText = essayItem.essay.title;

          // Store content and AI review
          essayContentByTitle[titleText] = essayItem.content || "";
          essayAIReviewByTitle[titleText] = essayItem.aiReviewContent || "";
        }
      });

      // Add essay content and AI review as columns
      essayTitles.forEach((titleText: any) => {
        // Use essay title directly as column name for clearer organization
        processedApplication[titleText] = essayContentByTitle[titleText] || "";

        // Only add AI Review column if it exists
        if (essayAIReviewByTitle[titleText]) {
          processedApplication[`AI Review: ${titleText}`] =
            essayAIReviewByTitle[titleText];
        }
      });

      return processedApplication;
    });
  };

  return {
    events,
    filteredEvents,
    selectedEvent,
    loading,
    searchTerm,
    handleSearchChange,
    handleSelectEvent,
    handleExport,
    fetchEvents,
    isExportLoading,
  };
};
