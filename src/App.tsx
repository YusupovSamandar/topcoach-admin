import {
  Admin,
  Resource,
  ListGuesser,
  EditGuesser,
  ShowGuesser,
  radiantLightTheme,
  radiantDarkTheme,
} from "react-admin";
import { dataProvider } from "./configs/data-provider";
import { getAuthProvider } from "./configs/auth.provider";
import { Layout } from "./components/others/Layout";
import { getPages } from "./components/getPages";
import { TABLE_NAMES } from "./api/Api";
import "./styles.css";

const authProvider = getAuthProvider();
export const App = () => {
  return (
    <Admin
      layout={Layout}
      dataProvider={dataProvider as any}
      authProvider={authProvider}
      theme={radiantLightTheme}
      darkTheme={radiantDarkTheme}
    >
      {Object.values(TABLE_NAMES).map((resource) => {
        const { list, edit, show, create } = getPages(resource);
        return (
          <Resource
            key={resource}
            name={resource}
            list={list ?? ListGuesser}
            edit={edit ?? EditGuesser}
            show={show ?? ShowGuesser}
            create={create ?? undefined}
          />
        );
      })}
    </Admin>
  );
};
