import { Autocomplete, Chip, CircularProgress, TextField } from "@mui/material";
import debounce from "lodash/debounce";
import get from "lodash/get";
import isEqual from "lodash/isEqual";
import React, { useCallback, useEffect, useState } from "react";
import { useInput } from "react-admin";

// --- Types ---
interface Option {
  id: string | number;
  [key: string]: any;
}

// Props for the wrapper component
interface MuiAutocompleteWrapperProps {
  // --- React Admin / Form Props ---
  source: string; // Source field name
  resource?: string; // Resource name (optional, for context)
  validate?: any; // Validation rules
  label?: string;
  helperText?: string;
  // --- Data Handling Props ---
  /** Function to fetch options based on search term. Should handle empty string ('') for initial fetch on focus. */
  fetchOptionsFunction: (searchTerm: string) => Promise<Option[]>;
  /** Optional: Function to fetch full records by IDs for initial value resolution. */
  fetchByIds?: (ids: (string | number)[]) => Promise<Option[]>;
  /** Path to the field used for displaying the option text (e.g., 'name.en'). */
  optionTextField: string;
  /** Path to the field used for the option's unique value (default: 'id'). */
  optionValueField?: string;
  /** Function to format the output passed to the form's onChange. */
  transformOutput: (selectedItems: Option[]) => any[];
  // --- MUI Autocomplete Props (subset) ---
  placeholder?: string;
  debounceTime?: number;
  disabled?: boolean;
  fullWidth?: boolean;
  noOptionsText?: string;
  /** Fetch options immediately on focus, even if input is empty. Defaults to true. */
  fetchOptionsOnFocus?: boolean;
  // Allow passing other Autocomplete props if needed
  [key: string]: any; // Allow other props to be passed down
}

export const CustomMultiSelect: React.FC<MuiAutocompleteWrapperProps> = ({
  // RA/Form props
  source,
  validate,
  label,
  helperText,
  resource, // Destructure resource even if not directly used, prevents passing down
  // Data handling
  fetchOptionsFunction,
  fetchByIds,
  optionTextField,
  optionValueField = "id",
  transformOutput,
  // MUI props
  placeholder,
  debounceTime = 500,
  disabled: disabledProp = false, // Rename to avoid conflict with loading state
  fullWidth = true,
  noOptionsText = "No options",
  fetchOptionsOnFocus = true, // Default to true
  ...rest // Pass other props down to Autocomplete
}) => {
  // --- Connect to React Admin Form ---
  const { field, fieldState, formState } = useInput({
    source,
    validate,
    ...rest,
  });

  // --- Component State ---
  const [selectedOptions, setSelectedOptions] = useState<Option[]>([]);
  const [availableOptions, setAvailableOptions] = useState<Option[]>([]);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isInitialLoading, setIsInitialLoading] = useState(false);
  const [open, setOpen] = useState(false); // Control Autocomplete open state

  // --- Utility Functions ---
  const getOptionText = useCallback(
    (option: Option | null | undefined): string => {
      if (!option) return "";
      return get(option, optionTextField, "") as string;
    },
    [optionTextField],
  );

  const getOptionValue = useCallback(
    (option: Option | null | undefined): string | number | undefined => {
      if (!option) return undefined;
      return get(option, optionValueField);
    },
    [optionValueField],
  );

  // --- Initial Value Resolution (Keep improved version) ---
  useEffect(() => {
    let isMounted = true;
    const formValue = field.value;
    const getIdsFromFormValue = (
      val: any[] | undefined,
    ): (string | number)[] => {
      if (!val || val.length === 0) return [];
      const firstVal = val[0];
      if (
        typeof firstVal === "object" &&
        firstVal !== null &&
        firstVal.id !== undefined
      ) {
        return val.map((item) => item.id).filter((id) => id !== undefined);
      }
      if (typeof firstVal === "string" || typeof firstVal === "number") {
        return val as (string | number)[];
      }
      return [];
    };
    const incomingIds = getIdsFromFormValue(formValue);
    const currentSelectedIds = selectedOptions
      .map(getOptionValue)
      .filter((id) => id !== undefined);
    const sortedIncomingIds = [...incomingIds].sort();
    const sortedCurrentSelectedIds = [...currentSelectedIds].sort();

    if (!isEqual(sortedIncomingIds, sortedCurrentSelectedIds)) {
      console.log(
        "MUI Wrapper: Form value changed, incoming IDs:",
        sortedIncomingIds,
      );
      if (incomingIds.length > 0 && fetchByIds) {
        setIsInitialLoading(true);
        fetchByIds(incomingIds)
          .then((fetchedItems) => {
            if (isMounted) setSelectedOptions(fetchedItems);
          })
          .catch((err) => {
            console.log("err", err);
            if (isMounted) setSelectedOptions([]);
          })
          .finally(() => {
            if (isMounted) setIsInitialLoading(false);
          });
      } else {
        setSelectedOptions([]);
      }
    }
    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(field.value), fetchByIds, getOptionValue]);

  // --- Fetch Options Logic ---
  const fetchOptions = useCallback(
    async (searchTerm: string, isFocusFetch: boolean = false) => {
      // Only set loading true if it's not already loading (prevents flicker on focus fetch)
      // or if it's a search fetch (searchTerm is not empty)
      if (!loading || searchTerm) {
        setLoading(true);
      }
      // If it's a focus fetch and we already have options, don't refetch unnecessarily
      if (isFocusFetch && availableOptions.length > 0 && !searchTerm) {
        setLoading(false); // Ensure loading is false
        return;
      }

      try {
        const results = await fetchOptionsFunction(searchTerm);
        // Filter out already selected options ONLY if it's a search fetch
        // For focus fetch (empty searchTerm), show all results including potentially selected ones if needed
        // Or adjust filtering logic based on desired focus behavior
        const selectedIdsSet = new Set(selectedOptions.map(getOptionValue));
        const filteredResults = searchTerm
          ? results.filter(
              (option) => !selectedIdsSet.has(getOptionValue(option)),
            )
          : results; // Show all for empty search term (focus)

        setAvailableOptions(filteredResults);
      } catch (error) {
        console.error("MUI Wrapper: Error fetching options:", error);
        setAvailableOptions([]); // Clear on error
      } finally {
        setLoading(false);
      }
    },
    [
      fetchOptionsFunction,
      selectedOptions,
      getOptionValue,
      loading,
      availableOptions.length,
    ],
  ); // Added loading dependencies

  // Debounced fetch for typing
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedFetchOptions = useCallback(
    debounce((term: string) => fetchOptions(term, false), debounceTime),
    [fetchOptions, debounceTime],
  );

  // Handle input changes for search
  const handleInputChange = (
    _event: React.SyntheticEvent,
    newInputValue: string,
    reason: string,
  ) => {
    setInputValue(newInputValue);
    if (reason === "input") {
      // Don't fetch if input is cleared by selecting an option
      if (newInputValue) {
        debouncedFetchOptions(newInputValue);
      } else {
        // Input cleared by user, fetch initial options if configured
        setAvailableOptions([]); // Clear previous search results
        debouncedFetchOptions.cancel();
        if (fetchOptionsOnFocus) {
          fetchOptions("", true); // Fetch initial options immediately
        }
      }
    }
  };

  // Handle opening the dropdown (on focus or click)
  const handleOpen = () => {
    setOpen(true);
    // Fetch initial options if input is empty and fetchOnFocus is enabled
    if (
      fetchOptionsOnFocus &&
      !inputValue /*&& availableOptions.length === 0*/
    ) {
      // Check availableOptions.length if you want to avoid refetching if options already exist
      console.log("MUI Wrapper: Fetching options on focus.");
      fetchOptions("", true); // Fetch immediately, indicate it's a focus fetch
    }
  };

  // Handle closing the dropdown
  const handleClose = () => {
    setOpen(false);
    // Optionally clear available options when dropdown closes
    // setAvailableOptions([]);
  };

  // Handle selection changes
  const handleChange = (_event: React.SyntheticEvent, newValue: Option[]) => {
    setSelectedOptions(newValue);
    field.onChange(transformOutput(newValue));
    // Keep dropdown open after selection if needed: setOpen(true);
  };

  // Determine combined disabled state
  const isDisabled = disabledProp || formState.isSubmitting || isInitialLoading;

  return (
    <Autocomplete
      // --- Core MUI Props ---
      multiple
      open={open} // Control open state
      onOpen={handleOpen} // Handle opening
      onClose={handleClose} // Handle closing
      options={availableOptions}
      value={selectedOptions}
      onChange={handleChange}
      inputValue={inputValue}
      onInputChange={handleInputChange}
      getOptionLabel={getOptionText}
      isOptionEqualToValue={(option, value) =>
        getOptionValue(option) === getOptionValue(value)
      }
      filterOptions={(x) => x} // Disable frontend filtering
      loading={loading}
      disabled={isDisabled}
      fullWidth={fullWidth}
      // --- Rendering ---
      renderTags={(value: readonly Option[], getTagProps) =>
        value.map((option: Option, index: number) => (
          <Chip
            label={getOptionText(option)}
            size="small"
            {...getTagProps({ index })}
            disabled={isDisabled}
            key={getOptionValue(option)}
          />
        ))
      }
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder}
          error={!!fieldState.error}
          helperText={fieldState.error?.message || helperText}
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <>
                {isInitialLoading ? (
                  <CircularProgress size={20} sx={{ mr: 1 }} />
                ) : null}
                {params.InputProps.startAdornment}
              </>
            ),
            endAdornment: (
              <>
                {/* Use loading state from Autocomplete, not our internal one */}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
          inputRef={field.ref} // Pass ref from useInput
        />
      )}
      noOptionsText={noOptionsText}
      {...rest}
    />
  );
};
