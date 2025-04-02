import { AuthProvider } from "react-admin";
import { saveTokens, getToken, removeTokens, ApiClient } from "../api/client";
import { PermissionEnum, TABLE_NAMES } from "../api/Api";

export const getAuthProvider = (): AuthProvider => {
  const permissionCache = new Map<string, Promise<boolean>>();
  return {
    async login(params) {
      const response = await ApiClient.admin.login({
        email: params.username,
        password: params.password,
      });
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
      return {
        ...user,
        fullName: user.profile.name,
      };
    },

    async canAccess({ resource, action }) {
      const cachekey = `${resource}-${action}`;
      if (permissionCache.has(cachekey)) {
        return permissionCache.get(cachekey)!;
      }

      let apiAction: PermissionEnum = PermissionEnum.ReadAny;
      switch (action) {
        case "create":
          apiAction = PermissionEnum.CreateAny;
          break;
        case "edit":
          apiAction = PermissionEnum.UpdateAny;
          break;
        case "delete":
          apiAction = PermissionEnum.DeleteAny;
          break;
      }
      const request = ApiClient.users
        .canAccess({
          action: apiAction,
          resource: resource as TABLE_NAMES,
        })
        .then((res) => !!res.data?.canAccess);
      permissionCache.set(cachekey, request);
      return request;
    },
  };
};
