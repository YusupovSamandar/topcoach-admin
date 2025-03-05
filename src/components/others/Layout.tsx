import { CheckForApplicationUpdate, Layout as RaLayout } from "react-admin";
import { MyMenu } from "./Menu";
import { PropsWithChildren } from "react";

export const Layout = ({ children }: PropsWithChildren) => (
  <RaLayout menu={MyMenu}>
    {children}
    <CheckForApplicationUpdate />
  </RaLayout>
);
