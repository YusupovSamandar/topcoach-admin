import { get } from "lodash";
import { Link, useRecordContext } from "react-admin";

interface Props {
  resource: string;
  source: string;
  sourceLabel: string;
}
export function RelationLink({ resource, source, sourceLabel }: Props) {
  const record = useRecordContext();
  const idPath = source + "." + "id";
  const path = source + "." + sourceLabel;
  const id = get(record, idPath);
  if (!record || !id) return null;
  const link = `/${resource}/${id}/show`;
  const label = get(record, path);
  return (
    <Link to={link}>
      <span>{label ?? id}</span>
    </Link>
  );
}
