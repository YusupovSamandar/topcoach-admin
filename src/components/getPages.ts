import {
  ContactEdit,
  ContactList,
  ContactShow,
  CreateUser,
  MentorEdit,
  MentorList,
  MentorShow,
  ProfileEdit,
  ProfileList,
  ProfileShow,
  ResetPwEdit,
  ResetPwList,
  ResetPwShow,
  SocialEdit,
  SocialList,
  SocialShow,
  TokenEdit,
  TokenList,
  TokenShow,
  UserEdit,
  UserList,
  UserShow,
  VerificationEdit,
  VerificationList,
  VerificationShow,
} from ".";
import { TABLE_NAMES } from "../api/Api";
import { ResourceValue } from "../constants";
import {
  EventList,
  EventShow,
  EventEdit,
  ExtraFormResponseList,
  ExtraFormResponseShow,
  ExtraFormResponseEdit,
  ExtraFormList,
  ExtraFormShow,
  ExtraFormEdit,
  ApplicationList,
  ApplicationShow,
  ApplicationEdit,
  EssayList,
  EssayShow,
  EssayEdit,
  EventFormList,
  EventFormShow,
  EventFormEdit,
  UserEssayList,
  UserEssayShow,
  UserEssayEdit,
} from "./events";
import {
  CurrencyList,
  CurrencyShow,
  CurrencyEdit,
  LinkList,
  LinkShow,
  LinkEdit,
  LocationList,
  LocationShow,
  LocationEdit,
  MediaShow,
  MediaEdit,
  ReportList,
  ReportShow,
  ReportEdit,
  ReviewList,
  ReviewShow,
  ReviewEdit,
  MediaList,
} from "./misc";
import { PaymentPlanShow } from "./payments/detail";
import { PaymentPlanEdit } from "./payments/edit";
import { PaymentPlanList } from "./payments/list";
import {
  SessionList,
  SessionShow,
  SessionEdit,
  SessionCancelList,
  SessionCancelShow,
  SessionCancelEdit,
} from "./sessions";
import {
  UnivList,
  UnivShow,
  UnivEdit,
  AcceptanceRateList,
  AcceptanceRateShow,
  AcceptanceRateEdit,
  ApplicationFeeList,
  ApplicationFeeShow,
  ApplicationFeeEdit,
  DeadlineList,
  DeadlineShow,
  DeadlineEdit,
  CertificationList,
  CertificationShow,
  CertificationEdit,
  DegreeList,
  DegreeShow,
  DegreeEdit,
  MajorList,
  MajorShow,
  MajorEdit,
  RankingList,
  RankingShow,
  RankingEdit,
  RequiredExamList,
  RequiredExamShow,
  RequiredExamEdit,
  ScholarshipList,
  ScholarshipShow,
  ScholarshipEdit,
  TuitionFeeList,
  TuitionFeeShow,
  TuitionFeeEdit,
  UnivTypeList,
  UnivTypeShow,
  UnivTypeEdit,
} from "./univs";
import { SmsVerifyEdit } from "./users/verifications/sms/edit";
import { SmsVerifyList } from "./users/verifications/sms/list";
import { SmsVerifyShow } from "./users/verifications/sms/show";

export const getPages = (resource: ResourceValue) => {
  switch (resource) {
    case "users":
      return {
        list: UserList,
        show: UserShow,
        edit: UserEdit,
        create: CreateUser,
      };

    case "contacts":
      return { list: ContactList, show: ContactShow, edit: ContactEdit };
    case TABLE_NAMES.MentorProfiles:
      return { list: MentorList, show: MentorShow, edit: MentorEdit };
    case "profiles":
      return { list: ProfileList, show: ProfileShow, edit: ProfileEdit };
    case TABLE_NAMES.ResetPasswords:
      return { list: ResetPwList, show: ResetPwShow, edit: ResetPwEdit };
    case TABLE_NAMES.Socials:
      return { list: SocialList, show: SocialShow, edit: SocialEdit };
    case TABLE_NAMES.UserTokens:
      return { list: TokenList, show: TokenShow, edit: TokenEdit };
    case TABLE_NAMES.SmsVerifications:
      return { list: SmsVerifyList, show: SmsVerifyShow, edit: SmsVerifyEdit };
    case TABLE_NAMES.UserVerifications:
      return {
        list: VerificationList,
        show: VerificationShow,
        edit: VerificationEdit,
      };
    // univs
    case "universities":
      return { list: UnivList, show: UnivShow, edit: UnivEdit };
    case "acceptance_rates":
      return {
        list: AcceptanceRateList,
        show: AcceptanceRateShow,
        edit: AcceptanceRateEdit,
      };
    case "application_fees":
      return {
        list: ApplicationFeeList,
        show: ApplicationFeeShow,
        edit: ApplicationFeeEdit,
      };
    case "deadlines":
      return { list: DeadlineList, show: DeadlineShow, edit: DeadlineEdit };
    case "certifications":
      return {
        list: CertificationList,
        show: CertificationShow,
        edit: CertificationEdit,
      };
    case "degrees":
      return { list: DegreeList, show: DegreeShow, edit: DegreeEdit };
    case "majors":
      return { list: MajorList, show: MajorShow, edit: MajorEdit };
    case "rankings":
      return { list: RankingList, show: RankingShow, edit: RankingEdit };
    case "required_exams":
      return {
        list: RequiredExamList,
        show: RequiredExamShow,
        edit: RequiredExamEdit,
      };
    case "scholarships":
      return {
        list: ScholarshipList,
        show: ScholarshipShow,
        edit: ScholarshipEdit,
      };
    case "tuition_fees":
      return {
        list: TuitionFeeList,
        show: TuitionFeeShow,
        edit: TuitionFeeEdit,
      };
    case TABLE_NAMES.UniversityTypes:
      return { list: UnivTypeList, show: UnivTypeShow, edit: UnivTypeEdit };

    // sesisons
    case "sessions":
      return { list: SessionList, show: SessionShow, edit: SessionEdit };
    case TABLE_NAMES.SessionCancels:
      return {
        list: SessionCancelList,
        show: SessionCancelShow,
        edit: SessionCancelEdit,
      };

    // events
    case "events":
      return { list: EventList, show: EventShow, edit: EventEdit };
    case TABLE_NAMES.AdditionalEventFormsResponses:
      return {
        list: ExtraFormResponseList,
        show: ExtraFormResponseShow,
        edit: ExtraFormResponseEdit,
      };
    case TABLE_NAMES.AdditionalEventForms:
      return { list: ExtraFormList, show: ExtraFormShow, edit: ExtraFormEdit };
    case "applications":
      return {
        list: ApplicationList,
        show: ApplicationShow,
        edit: ApplicationEdit,
      };
    case "essays":
      return { list: EssayList, show: EssayShow, edit: EssayEdit };
    case TABLE_NAMES.EventForms:
      return { list: EventFormList, show: EventFormShow, edit: EventFormEdit };
    case TABLE_NAMES.UserEssays:
      return { list: UserEssayList, show: UserEssayShow, edit: UserEssayEdit };

    // misc
    case "currencies":
      return { list: CurrencyList, show: CurrencyShow, edit: CurrencyEdit };
    case "links":
      return { list: LinkList, show: LinkShow, edit: LinkEdit };
    case "locations":
      return { list: LocationList, show: LocationShow, edit: LocationEdit };
    case "media":
      return { list: MediaList, show: MediaShow, edit: MediaEdit };
    case "reports":
      return { list: ReportList, show: ReportShow, edit: ReportEdit };
    case "reviews":
      return { list: ReviewList, show: ReviewShow, edit: ReviewEdit };

    // Payments
    case TABLE_NAMES.PaymentPlans:
      return {
        list: PaymentPlanList,
        show: PaymentPlanShow,
        edit: PaymentPlanEdit,
      };

    default:
      return { list: null, show: null, edit: null };
  }
};
