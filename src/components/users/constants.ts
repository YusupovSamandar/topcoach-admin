import {
  ApplicationStatusEnum,
  LoginMethod,
  MentorExperienceLevel,
  MentorProfileStatusEnum,
  RoleEnum,
  SessionTypeEnum,
  UserRole,
} from "../../api/Api";

export const transformToEnumSelect = (enumObj: Record<string, any>) =>
  Object.entries(enumObj)
    .filter(([key]) => isNaN(Number(key)))
    .map(([key, value]) => ({
      name: key,
      id: value,
    }));

export const RoleEnumSelect = transformToEnumSelect(RoleEnum);
export const LoginMethodSelect = transformToEnumSelect(LoginMethod);
export const ProfileRoleSelect = transformToEnumSelect(UserRole);
export const MentorStatusSelect = transformToEnumSelect(
  MentorProfileStatusEnum,
);
export const MentorLevelSelect = transformToEnumSelect(MentorExperienceLevel);

// Sessions
export const SessionTypeSelect = transformToEnumSelect(SessionTypeEnum);

// Applications
export const ApplicationStatusSelect = transformToEnumSelect(
  ApplicationStatusEnum,
);
