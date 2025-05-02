import { ApiClient } from "../../../api/client";

export const searchUniversities = async (
  searchTerm: string,
): Promise<any[]> => {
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

export const fetchUniversitiesByIds = async (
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

export const transformToIdObjects = (selectedItems: any[]) => {
  return selectedItems.map((item) => ({ id: item.id }));
};

// --- Validation function ---
export const validateSelection = (
  value: any[] | undefined,
): string | undefined => {
  if (!value || value.length === 0) {
    return "Please select at least one university"; // RA expects undefined for success, string for error
  }
  return undefined; // Validation passes
};
