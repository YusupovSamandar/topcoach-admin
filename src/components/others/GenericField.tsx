import {
  ArrayField,
  ChipField,
  EmailField,
  Labeled,
  NumberField,
  SingleFieldList,
  TextField,
  UrlField,
  useRecordContext,
} from "react-admin";
import { DateFieldFormatted } from "./fields/DateField";

const GenericField = ({ source, record }: { source: string; record?: any }) => {
  if (!record) return null;
  const value = record[source];

  if (!value) return null;

  // Handle different data types
  if (typeof value === "number")
    return <NumberField source={source} record={record} />;
  if (typeof value === "string") {
    if (value.includes("@"))
      return <EmailField source={source} record={record} />;
    if (value.startsWith("http"))
      return <UrlField source={source} record={record} />;
    if (value.match(/^\d{4}-\d{2}-\d{2}T/))
      return <DateFieldFormatted source={source} record={record} />;
    return <TextField source={source} record={record} />;
  }

  // Handle arrays (both primitives & objects)
  if (Array.isArray(value)) {
    if (typeof value[0] === "object") {
      return value.map((item, index) => (
        <div key={index}>
          <GenericShowFields record={item} />
        </div>
      ));
    }
    return (
      <ArrayField source={source} record={record}>
        <SingleFieldList>
          <ChipField source="." />
        </SingleFieldList>
      </ArrayField>
    );
  }

  // Handle nested objects
  if (typeof value === "object") return <GenericShowFields record={value} />;

  return <TextField source={source} record={record} />;
};

export const GenericShowFields = ({ record }: { record?: any }) => {
  const recordContext = useRecordContext();
  const recordF = record ?? recordContext;
  console.log("record in general", recordF);
  if (!recordF) return null;
  return (
    <div>
      {Object.entries(recordF).map(([key, value]) => {
        console.log(`typeof ${key}`, typeof value, value);
        const isNested = typeof value === "object" && !!value;
        return (
          <div
            key={key}
            style={{
              background: isNested ? "#121212" : undefined,
              padding: isNested ? 10 : undefined,
            }}
          >
            <Labeled label={key} key={key}>
              <GenericField key={key} source={key} record={recordF} />
            </Labeled>
          </div>
        );
      })}
    </div>
  );
};
