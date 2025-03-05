import { LoginMethod, RoleEnum } from "../../api/Api";

export const RoleEnumSelect = Object.entries(RoleEnum)
  .filter(([key]) => isNaN(Number(key)))
  .map(([key, value]) => ({
    name: key,
    id: value,
  }));

export const LoginMethodSelect = Object.entries(LoginMethod)
  .filter(([key]) => isNaN(Number(key)))
  .map(([key, value]) => ({
    name: key,
    id: value,
  }));
