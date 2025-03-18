import { FunctionField } from "react-admin";

interface Props {
  record?: any;
  source: string;
  limit?: number;
}
export const TextFieldLimited = ({ source, record, limit = 40 }: Props) => {
  const getShort = (value: string) => {
    if (value?.length > limit) {
      return value.slice(0, limit) + "...";
    }
    return value;
  };
  return (
    <FunctionField
      record={record}
      source={source}
      render={(value: any) => {
        if (!value?.[source]) return null;
        return <span>{getShort(value?.[source])}</span>;
      }}
    />
  );
};
