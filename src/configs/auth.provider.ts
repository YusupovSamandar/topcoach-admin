import { AuthProvider } from "react-admin";
import { saveTokens, getToken, removeTokens, ApiClient } from "../api/client";

export const getAuthProvider = (): AuthProvider => {
  return {
    async login(params) {
      const response = await ApiClient.admin.login({
        email: params.username,
        password: params.password,
      });
      console.log("response", response);
      const data = response.data;
      saveTokens(data.user.access, data.user.refresh);
    },

    async checkError(error) {
      const status = error.status;
      if (status === 401) {
        removeTokens();
        throw new Error();
      }
    },

    async checkAuth() {
      const { accessToken } = getToken();
      if (!accessToken) throw new Error("Unauthorized");
    },

    async logout() {
      removeTokens();
    },

    async getIdentity() {
      const user = (await ApiClient.users.getMe()).data;
      console.log("user", user);
      return {
        ...user,
        fullName: user.profile.name,
      };
    },
  };
};
