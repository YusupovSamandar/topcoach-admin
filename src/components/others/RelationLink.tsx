import { get } from "lodash";
import { Link, useRecordContext } from "react-admin";

interface Props {
  resource: string;
  source: string;
  sourceLabel: string;
}
export function RelationLink({ resource, source, sourceLabel }: Props) {
  const record = useRecordContext();
  if (!record || !record[source]?.id) return null;
  const link = `/${resource}/${record[source]?.id}/show`;
  const path = source + "." + sourceLabel;
  const label = get(record, path);
  return (
    <Link to={link}>
      <span>{label ?? record[source]?.id}</span>
    </Link>
  );
}
