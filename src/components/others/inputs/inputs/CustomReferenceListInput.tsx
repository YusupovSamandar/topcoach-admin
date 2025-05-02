// !!! UNUSED. USE `CustomMultiSelect`
import {
  Box,
  Chip,
  CircularProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Paper,
  TextField,
} from "@mui/material";
import debounce from "lodash/debounce";
import get from "lodash/get";
import isEqual from "lodash/isEqual";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// --- Types ---
interface Option {
  id: string | number;
  [key: string]: any;
}

interface CustomMultiSelectProps {
  value?: Array<string | number | Option>;
  onChange: (newValue: any[]) => void;
  fetchOptionsFunction: (searchTerm: string) => Promise<Option[]>;
  fetchByIds?: (ids: (string | number)[]) => Promise<Option[]>;
  optionTextField: string;
  optionValueField?: string;
  transformOutput: (selectedItems: Option[]) => any[];
  label?: string;
  placeholder?: string;
  debounceTime?: number;
  disabled?: boolean;
  // Removed 'required' prop - validation handled by form library
  helperText?: string;
  error?: boolean;
  noOptionsText?: string;
  // New prop to control fetching on focus when input is empty
  fetchOptionsOnFocus?: boolean;
}

export const CustomMultiSelectOld: React.FC<CustomMultiSelectProps> = ({
  value: initialValue = [],
  onChange,
  fetchOptionsFunction,
  fetchByIds,
  optionTextField,
  optionValueField = "id",
  transformOutput,
  label,
  placeholder = "Search and select...",
  debounceTime = 500,
  disabled = false,
  // Removed required prop
  helperText,
  error = false,
  noOptionsText = "No matching options found.",
  fetchOptionsOnFocus = true, // Default to true: fetch options on focus if input empty
}) => {
  const [selectedItems, setSelectedItems] = useState<Option[]>([]);
  const [inputValue, setInputValue] = useState<string>("");
  const [availableOptions, setAvailableOptions] = useState<Option[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(false);

  const inputRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  const selectedIds = useMemo(
    () => new Set(selectedItems.map(getOptionValue)),
    [selectedItems, getOptionValue],
  );

  // --- Initial Value / Prop Value Processing (Keep the improved version) ---
  useEffect(() => {
    let isMounted = true;
    const getIdsFromValue = (
      val: Array<string | number | Option> | undefined,
    ): (string | number)[] => {
      if (!val || val.length === 0) return [];
      const firstVal = val[0];
      if (typeof firstVal === "object" && firstVal !== null) {
        return val
          .map((item) => getOptionValue(item as Option))
          .filter((id) => id !== undefined) as (string | number)[];
      }
      return val.filter(
        (id) => typeof id === "string" || typeof id === "number",
      ) as (string | number)[];
    };

    const incomingIds = getIdsFromValue(initialValue);
    const currentIds = selectedItems
      .map(getOptionValue)
      .filter((id) => id !== undefined);
    const sortedIncomingIds = [...incomingIds].sort();
    const sortedCurrentIds = [...currentIds].sort();

    if (!isEqual(sortedIncomingIds, sortedCurrentIds)) {
      console.log(
        "Value prop changed, incoming IDs:",
        sortedIncomingIds,
        "current IDs:",
        sortedCurrentIds,
      );
      setIsInitialLoading(true);

      const processValue = async () => {
        if (incomingIds.length === 0) {
          if (isMounted) {
            setSelectedItems([]);
            setIsInitialLoading(false);
          }
          return;
        }
        const firstValue = initialValue?.[0];
        if (
          typeof firstValue === "object" &&
          firstValue !== null &&
          getOptionValue(firstValue as Option) !== undefined
        ) {
          const objectsFromValue = initialValue as Option[];
          const idsFromObjects = objectsFromValue
            .map(getOptionValue)
            .filter((id) => id !== undefined);
          if (isEqual([...idsFromObjects].sort(), sortedIncomingIds)) {
            if (isMounted) {
              setSelectedItems(objectsFromValue);
              setIsInitialLoading(false);
            }
            return;
          }
        }
        if (fetchByIds && incomingIds.length > 0) {
          try {
            const fetchedItems = await fetchByIds(incomingIds);
            if (isMounted) {
              const fetchedItemIds = fetchedItems
                .map(getOptionValue)
                .filter((id) => id !== undefined);
              if (isEqual([...fetchedItemIds].sort(), sortedIncomingIds)) {
                setSelectedItems(fetchedItems);
              } else {
                setSelectedItems([]);
              }
            }
          } catch (error) {
            if (isMounted) setSelectedItems([]);
          } finally {
            if (isMounted) setIsInitialLoading(false);
          }
        } else if (incomingIds.length > 0) {
          if (isMounted) {
            setSelectedItems([]);
            setIsInitialLoading(false);
          }
        } else {
          if (isMounted) setIsInitialLoading(false);
        }
      };
      processValue();
    } else {
      if (isInitialLoading) setIsInitialLoading(false);
    }
    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialValue, fetchByIds, getOptionValue]);

  // --- API Call for Search ---
  const fetchOptions = useCallback(
    async (searchTerm: string) => {
      // No check for searchTerm here, allow empty search if fetchOptionsOnFocus is true
      if (!fetchOptionsFunction) {
        setAvailableOptions([]);
        setIsLoading(false);
        return;
      }
      setIsLoading(true);
      try {
        // Pass the searchTerm (can be empty)
        const results = await fetchOptionsFunction(searchTerm);
        const filteredOptions = results.filter(
          (option) => !selectedIds.has(getOptionValue(option)),
        );
        setAvailableOptions(filteredOptions);
      } catch (error) {
        console.error(
          "Error fetching options via fetchOptionsFunction:",
          error,
        );
        setAvailableOptions([]);
      } finally {
        setIsLoading(false);
      }
    },
    [fetchOptionsFunction, selectedIds, getOptionValue],
  );

  // Debounced version for typing
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedFetchOptions = useCallback(
    debounce(fetchOptions, debounceTime),
    [fetchOptions, debounceTime],
  );
  // Non-debounced version for focus
  const fetchOptionsImmediately = useCallback(fetchOptions, [fetchOptions]);

  // --- Effect to fetch options ---
  useEffect(() => {
    let isMounted = true;
    if (isDropdownOpen) {
      if (inputValue) {
        // User is typing, use debounce
        debouncedFetchOptions(inputValue);
      } else if (fetchOptionsOnFocus) {
        // Dropdown is open, input is empty, fetch initial options immediately
        // Cancel any pending debounced calls first
        debouncedFetchOptions.cancel();
        // Fetch immediately
        if (isMounted) {
          // Check if still mounted before async call
          fetchOptionsImmediately("");
        }
      } else {
        // Dropdown open, input empty, but don't fetch on focus
        setAvailableOptions([]);
        debouncedFetchOptions.cancel();
      }
    } else {
      // Dropdown closed, clear options and cancel fetches
      setAvailableOptions([]);
      debouncedFetchOptions.cancel();
    }
    return () => {
      isMounted = false; // Prevent state updates after unmount
      debouncedFetchOptions.cancel();
    };
  }, [
    inputValue,
    isDropdownOpen,
    fetchOptionsOnFocus,
    debouncedFetchOptions,
    fetchOptionsImmediately,
  ]);

  // --- Event Handlers ---
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    setInputValue(newValue);
    // Always open dropdown when user types
    if (!isDropdownOpen) {
      setIsDropdownOpen(true);
    }
  };

  const handleSelectOption = (option: Option) => {
    const newSelectedItems = [...selectedItems, option];
    setSelectedItems(newSelectedItems);
    setInputValue("");
    setIsDropdownOpen(false);
    setAvailableOptions([]);
    onChange(transformOutput(newSelectedItems));
  };

  const handleRemoveItem = (itemToRemove: Option) => {
    const itemValueToRemove = getOptionValue(itemToRemove);
    const newSelectedItems = selectedItems.filter(
      (item) => getOptionValue(item) !== itemValueToRemove,
    );
    setSelectedItems(newSelectedItems);
    onChange(transformOutput(newSelectedItems));
  };

  const handleInputFocus = () => {
    // Open dropdown on focus
    setIsDropdownOpen(true);
  };

  const handleInputBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.relatedTarget as Node)
    ) {
      setTimeout(() => setIsDropdownOpen(false), 150);
    }
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target as Node) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <Box sx={{ position: "relative" }} ref={inputRef}>
      <TextField
        fullWidth
        label={label}
        placeholder={placeholder}
        value={inputValue}
        onChange={handleInputChange}
        onFocus={handleInputFocus} // Open dropdown on focus
        onBlur={handleInputBlur}
        disabled={disabled || isInitialLoading}
        // Removed 'required' prop here
        error={error}
        helperText={helperText}
        InputProps={{
          startAdornment: (
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 0.5,
                p: 0.5,
                maxWidth: "calc(100% - 50px)",
                alignItems: "center",
              }}
            >
              {isInitialLoading && (
                <CircularProgress size={20} sx={{ mr: 1 }} />
              )}
              {!isInitialLoading &&
                selectedItems.map((item) => {
                  const itemText = getOptionText(item);
                  const itemValue = getOptionValue(item);
                  return (
                    <Chip
                      key={itemValue ?? `fallback-${Math.random()}`}
                      label={itemText}
                      size="small"
                      onDelete={
                        disabled ? undefined : () => handleRemoveItem(item)
                      }
                      disabled={disabled}
                    />
                  );
                })}
            </Box>
          ),
          endAdornment:
            isLoading && isDropdownOpen ? <CircularProgress size={20} /> : null,
        }}
        InputLabelProps={{
          shrink:
            isInitialLoading ||
            selectedItems.length > 0 ||
            !!inputValue ||
            isDropdownOpen ||
            undefined,
        }} // Shrink label if dropdown is open too
      />
      {isDropdownOpen && (
        <Paper
          ref={dropdownRef}
          elevation={3}
          sx={{
            position: "absolute",
            zIndex: 1100,
            width: "100%",
            maxHeight: "250px",
            overflowY: "auto",
            mt: 0.5,
          }}
        >
          <List dense disablePadding>
            {availableOptions.length > 0
              ? availableOptions.map((option) => (
                  <ListItem key={getOptionValue(option)} disablePadding>
                    <ListItemButton
                      onClick={() => handleSelectOption(option)}
                      disabled={disabled}
                    >
                      <ListItemText primary={getOptionText(option)} />
                    </ListItemButton>
                  </ListItem>
                ))
              : !isLoading && ( // Show message if not loading, regardless of inputValue now
                  <ListItem>
                    <ListItemText secondary={noOptionsText} />
                  </ListItem>
                )}
            {isLoading && (
              <ListItem sx={{ justifyContent: "center", py: 1 }}>
                <CircularProgress size={24} />
              </ListItem>
            )}
          </List>
        </Paper>
      )}
    </Box>
  );
};
