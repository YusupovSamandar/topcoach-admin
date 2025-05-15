import { DateField, DateFieldProps } from "react-admin";

export function DateFieldFormatted(props: DateFieldProps) {
  return (
    <DateField
      options={{
        dateStyle: "medium",
        timeStyle: "short",
      }}
      showTime
      {...props}
    />
  );
}
