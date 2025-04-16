import { useState, useEffect } from "react";
import {
  ReferenceArrayInput,
  AutocompleteArrayInput,
  useRecordContext,
} from "react-admin";

interface CustomManyToManyInputProps {
  source: string;
  reference: string;
  label?: string;
  filter?: object;
  optionText?: string;
  fullWidth?: boolean;
  perPage?: number;
  searchParam?: string; // Add a new prop to specify the search parameter
}

/**
 * Custom component for handling many-to-many relationships
 * Saves data as array of objects with IDs: [{ id: "id1" }, { id: "id2" }]
 * Instead of just array of IDs: ["id1", "id2"]
 */
export const CustomManyToManyInput = (props: CustomManyToManyInputProps) => {
  const {
    source,
    reference,
    label,
    filter = { deletedAt: null },
    optionText = "name.en",
    fullWidth = true,
    perPage = 25,
    searchParam = "name", // Default search parameter
  } = props;

  // transform searchParam from "foo.bar" to "foo[bar]"
  const transformedSearchParam = searchParam.split(".").reduce((acc, part) => {
    if (acc === "") return part;
    return `${acc}[${part}]`;
  }, "");

  const record = useRecordContext();
  const [initialized, setInitialized] = useState(false);

  // Log initial values for debugging
  useEffect(() => {
    if (record && record[source] && !initialized) {
      console.log(`Initial ${source} values:`, record[source]);
      setInitialized(true);
    }
  }, [record, source, initialized]);

  return (
    <ReferenceArrayInput
      perPage={perPage}
      source={source}
      reference={reference}
      filter={filter}
      label={label}
    >
      <AutocompleteArrayInput
        clearOnBlur={false}
        optionText={optionText}
        fullWidth={fullWidth}
        filterToQuery={(searchText) => ({
          [transformedSearchParam]: searchText,
        })}
        // Transform IDs to objects with ID when saving
        parse={(value) => {
          console.log(`Parsing ${source} for save:`, value);
          if (!Array.isArray(value)) return [];

          // Transform each ID to {id: id} format
          return value.map((item) => {
            // If it's already an object with an id, return just the ID part
            if (typeof item === "object" && item.id) {
              return { id: item.id };
            }
            // If it's just an ID (string), transform to {id: id}
            return { id: item };
          });
        }}
        // Format existing values for display in the input
        format={(value) => {
          console.log(`Formatting ${source} for display:`, value);
          if (!Array.isArray(value)) return [];

          // Extract just the IDs from the objects for the autocomplete component
          return value.map((item) =>
            typeof item === "object" && item.id ? item.id : item,
          );
        }}
      />
    </ReferenceArrayInput>
  );
};
