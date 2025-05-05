import { PropsWithChildren } from "react";
import { ArrayInput, SimpleFormIterator } from "react-admin";

interface Props {
  source: string;
  resource?: string;
  label?: string;
}
export const OneToManyInput = ({
  source,
  resource,
  children,
  label,
}: PropsWithChildren<Props>) => {
  return (
    <ArrayInput source={source} resource={resource} label={label}>
      <SimpleFormIterator getItemLabel={(index) => `${label} #${index + 1}`}>
        {children}
      </SimpleFormIterator>
    </ArrayInput>
  );
};
