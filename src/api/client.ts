import { Api } from "./Api";

export const BASE_URL = "https://topcoach.uz/api";
export const getToken = () => {
  const accessToken = localStorage.getItem("access");
  const refreshToken = localStorage.getItem("refresh");
  return { accessToken, refreshToken };
};

export const getClient = () => {
  const { accessToken } = getToken();
  return new Api({
    baseURL: BASE_URL,
    headers: {
      Accept: "application/json",
      Authorization: accessToken ? "Bearer " + accessToken : undefined,
    },
  });
};

export const ApiClient = getClient();

export const saveTokens = (access: string, refresh: string) => {
  localStorage.setItem("access", access);
  localStorage.setItem("refresh", refresh);
  // @ts-ignore
  ApiClient.instance.defaults.headers = {
    ...ApiClient.instance.defaults.headers,
    Authorization: access ? "Bearer " + access : null,
  };
};

export const removeTokens = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
};
