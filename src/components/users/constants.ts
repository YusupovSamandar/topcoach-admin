import {
  ApplicationStatusEnum,
  BookingStatusEnum,
  ContinentsEnum,
  EventInputTypeEnum,
  LoginMethod,
  MEDIA_TAGS,
  MediaEnum,
  MentorExperienceLevel,
  MentorProfileStatusEnum,
  PaymentPlanTypeEnum,
  RankEnum,
  RoleEnum,
  ScholarshipsTypesEnum,
  SessionTypeEnum,
  PaymentStatusEnum,
  PaymentMethodEnum,
  UserRole,
  MajorTypeEnum,
  EventFormTypeEnum,
  UniversitySectorEnum,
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
export const SessionTypesSelect = transformToEnumSelect(SessionTypeEnum);
export const paymentStatusSelect = transformToEnumSelect(PaymentStatusEnum);
export const paymentMethodSelect = transformToEnumSelect(PaymentMethodEnum);

export const UnivRankSelect = transformToEnumSelect(RankEnum);
export const ScholarshipsSelect = transformToEnumSelect(ScholarshipsTypesEnum);
export const EventInputTypeSelect = transformToEnumSelect(EventInputTypeEnum);
export const MentorStatusSelect = transformToEnumSelect(
  MentorProfileStatusEnum,
);
export const MentorLevelSelect = transformToEnumSelect(MentorExperienceLevel);

export const PaymentPlanTypeSelect = transformToEnumSelect(PaymentPlanTypeEnum);
// Sessions
export const SessionTypeSelect = transformToEnumSelect(SessionTypeEnum);

// Applications
export const ApplicationStatusSelect = transformToEnumSelect(
  ApplicationStatusEnum,
);

export const ContinentsSelect = transformToEnumSelect(ContinentsEnum);
export const MajorTypeSelect = transformToEnumSelect(MajorTypeEnum);
export const MediaTypeSelect = transformToEnumSelect(MediaEnum);
export const MediaTagsSelect = transformToEnumSelect(MEDIA_TAGS);
export const EventFormTypeSelect = transformToEnumSelect(EventFormTypeEnum);

// payments
export const BookingStatusSelect = transformToEnumSelect(BookingStatusEnum);
export const UniversitySectorSelect =
  transformToEnumSelect(UniversitySectorEnum);
