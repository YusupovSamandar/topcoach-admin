import { DateField, DateFieldProps } from "react-admin";

export const DateFieldFormatted = (props: DateFieldProps) => {
  return <DateField {...props} options={{ dateStyle: "long" }} />;
};
