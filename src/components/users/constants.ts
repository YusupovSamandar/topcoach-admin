import { LoginMethod, RoleEnum } from "../../api/Api";

export const transformToEnumSelect = (enumObj: Record<string, any>) =>
  Object.entries(enumObj)
    .filter(([key]) => isNaN(Number(key)))
    .map(([key, value]) => ({
      name: key,
      id: value,
    }));

export const RoleEnumSelect = transformToEnumSelect(RoleEnum);

export const LoginMethodSelect = transformToEnumSelect(LoginMethod);
