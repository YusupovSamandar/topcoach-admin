import { Labeled, Link, useRecordContext } from "react-admin";
import { TABLE_NAMES } from "../../api/Api";

export const UniversityRelation = ({
  source,
  value,
}: {
  source?: string;
  value?: string;
}) => {
  const record = useRecordContext();
  const path = record?.university?.id ?? (source ? record?.[source] : null);
  const univPage = `/${TABLE_NAMES.Universities}/${path}/show`;
  if (!record) return null;
  return (
    <Labeled label="University">
      <Link to={univPage}>
        <span>{record?.university?.name ?? value}</span>
      </Link>
    </Labeled>
  );
};
