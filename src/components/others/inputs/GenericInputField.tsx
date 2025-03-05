import {
  TextInput,
  NumberInput,
  DateInput,
  ArrayInput,
  SimpleFormIterator,
  SelectInput,
} from "react-admin";

const GenericInput = ({
  source,
  record,
  choices,
}: {
  source: string;
  record?: any;
  choices?: any[];
}) => {
  if (!record) return null;
  const value = record[source];

  if (!value) return null;

  // Handle primitive types
  if (typeof value === "number") return <NumberInput source={source} />;
  if (typeof value === "string") {
    if (value.match(/^\d{4}-\d{2}-\d{2}T/))
      return <DateInput source={source} />;
    return <TextInput source={source} />;
  }

  // Handle enums (if choices are provided)
  if (choices) return <SelectInput source={source} choices={choices} />;

  // Handle arrays
  if (Array.isArray(value)) {
    if (typeof value[0] === "object") {
      return value.map((item, index) => (
        <GenericEditFields
          key={index}
          record={item}
          prefix={`${source}.${index}`}
        />
      ));
    }
    return (
      <ArrayInput source={source}>
        <SimpleFormIterator>
          <TextInput source="." />
        </SimpleFormIterator>
      </ArrayInput>
    );
  }

  // Handle nested objects
  if (typeof value === "object")
    return <GenericEditFields record={value} prefix={source} />;

  return <TextInput source={source} />;
};

export const GenericEditFields = ({
  record,
  prefix = "",
  relations = {},
}: {
  record?: any;
  prefix?: string;
  relations?: any;
}) => {
  if (!record) return null;
  return (
    <div>
      {Object.entries(record).map(([key]) => {
        const fullPath = prefix ? `${prefix}.${key}` : key;
        return (
          <GenericInput
            key={key}
            source={fullPath}
            record={record}
            choices={relations[fullPath]} // Pass relation choices if available
          />
        );
      })}
    </div>
  );
};
