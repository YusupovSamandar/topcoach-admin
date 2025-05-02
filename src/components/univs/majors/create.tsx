// !!! NOT USED. CUSTOM FORM
import React from "react";
import { useForm, Controller } from "react-hook-form";
import { Button, Box } from "@mui/material";
import { ApiClient } from "../../../api/client";
import { CustomMultiSelectOld } from "../../others/inputs/inputs/CustomReferenceListInput";

const searchUniversities = async (searchTerm: string): Promise<any[]> => {
  try {
    // Use your existing fetch logic here
    // Adjust the filter key ('name.en_search') as needed for your API
    const response = await ApiClient.admin.univs({
      name: !!searchTerm ? searchTerm : undefined,
      _start: 0,
      _end: 20,
    } as any);
    console.log("response.data", response.data);
    return (response.data as any)?.data; // Return the array of university objects
  } catch (error) {
    console.error("Error searching universities:", error);
    return []; // Return empty array on error
  }
};

const fetchUniversitiesByIds = async (
  ids: (string | number)[],
): Promise<any[]> => {
  if (!ids || ids.length === 0) return [];
  try {
    // Use your existing fetch logic here
    const response = await ApiClient.admin.univs({ id: ids } as any);
    return (response.data as any)?.data; // Return the array of university objects
  } catch (error) {
    console.error("Error fetching universities by ID:", error);
    return []; // Return empty array on error
  }
};

// --- Component ---

interface MajorFormData {
  majorName: string;
  description: string;
  universities: { id: number }[]; // API expects array of objects with id
}

interface MajorFormData {
  majorName: string;
  description: string;
  universities: { id: number }[]; // API expects array of objects with id
}

// Helper for validation
const validateSelection = (value: any[] | undefined): boolean | string => {
  if (!value || value.length === 0) {
    return "Please select at least one university"; // Error message
  }
  return true; // Validation passes
};

export const MajorCreate: React.FC = () => {
  const { handleSubmit, control, watch } = useForm<MajorFormData>({
    defaultValues: {
      majorName: "",
      description: "",
      universities: [],
    },
  });

  const onSubmit = (data: MajorFormData) => {
    console.log("Form Submitted:", data);
  };

  const transformToIdObjects = (selectedItems: any[]) => {
    return selectedItems.map((item) => ({ id: item.id }));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Box
        sx={{ display: "flex", flexDirection: "column", gap: 2, maxWidth: 500 }}
      >
        {/* Other form fields */}

        <Controller
          name="universities"
          control={control}
          // --- Updated Validation Rule ---
          rules={{ validate: validateSelection }} // Use the custom validation function
          render={({ field, fieldState }) => (
            <CustomMultiSelectOld
              value={field.value}
              onChange={field.onChange}
              fetchOptionsFunction={searchUniversities}
              fetchByIds={fetchUniversitiesByIds}
              label="Select Universities (Custom)"
              optionTextField="name.en"
              transformOutput={transformToIdObjects}
              debounceTime={400}
              placeholder="Search universities..."
              // Removed 'required' prop
              error={!!fieldState.error}
              helperText={fieldState.error?.message} // Display validation error message
              fetchOptionsOnFocus={true} // Enable fetching initial options on focus
            />
          )}
        />

        <Button type="submit" variant="contained">
          Create Major
        </Button>

        <pre style={{ fontSize: "0.8em", background: "#eee", padding: "10px" }}>
          Form Value: {JSON.stringify(watch(), null, 2)}
        </pre>
      </Box>
    </form>
  );
};
