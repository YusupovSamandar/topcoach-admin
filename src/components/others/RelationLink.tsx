import { Link, useRecordContext } from "react-admin";

interface Props {
  resource: string;
  source: string;
  sourceLabel: string;
}
export function RelationLink({ resource, source, sourceLabel }: Props) {
  const record = useRecordContext();
  if (!record) return null;
  const link = `/${resource}/${record[source]?.id}/show`;
  return (
    <Link to={link}>
      <span>{record[source]?.[sourceLabel]}</span>
    </Link>
  );
}
