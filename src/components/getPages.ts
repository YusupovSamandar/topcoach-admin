import { EditGuesser, ListGuesser, ShowGuesser } from "react-admin";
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
  EventCreate,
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
  LocationCreate,
  LinkCreate,
} from "./misc";
import { PaymentPlanShow } from "./payments/paymentPlans/detail";
import { PaymentPlanEdit } from "./payments/paymentPlans/edit";
import { PaymentPlanList } from "./payments/paymentPlans/list";
import {
  SessionList,
  SessionShow,
  SessionEdit,
  SessionCancelList,
  SessionCancelShow,
  SessionCancelEdit,
  CalendarList,
  CalendarEdit,
  CalendarShow,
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
  AcceptanceRateCreate,
  ApplicationFeeCreate,
  MajorCreate2,
  CertificationCreate,
  DeadlineCreate,
  DegreeCreate,
  RankingCreate,
  RequiredExamCreate,
  ScholarshipCreate,
  TuitionFeeCreate,
  UnivTypeCreate,
  UnivCreate,
} from "./univs";
import { SmsVerifyEdit } from "./users/verifications/sms/edit";
import { SmsVerifyList } from "./users/verifications/sms/list";
import { SmsVerifyShow } from "./users/verifications/sms/show";
import { PaymentList } from "./payments/list";
import { PaymentShow } from "./payments/detail";
import { PaymentEdit } from "./payments/edit";
import { BookingEdit } from "./payments/bookings/edit";
import { BookingList } from "./payments/bookings/list";
import { BookingShow } from "./payments/bookings/detail";
import { BlogShow } from "./misc/blogs/show";
import { BlogList } from "./misc/blogs/list";
import { BlogEdit } from "./misc/blogs/edit";
import { BlogCreate } from "./misc/blogs/create";
import { EventBookingShow } from "./payments/eventBooking/show";
import { EventBookingList } from "./payments/eventBooking/list";
import { EventBookingEdit } from "./payments/eventBooking/edit";

export const getPages = (resource: ResourceValue) => {
  switch (resource) {
    case TABLE_NAMES.Users:
      return {
        list: UserList,
        show: UserShow,
        edit: UserEdit,
        create: CreateUser,
      };

    case TABLE_NAMES.Contacts:
      return { list: ContactList, show: ContactShow, edit: ContactEdit };
    case TABLE_NAMES.MentorProfiles:
      return { list: MentorList, show: MentorShow, edit: MentorEdit };
    case TABLE_NAMES.Profiles:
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
    case TABLE_NAMES.Universities:
      return {
        list: UnivList,
        show: UnivShow,
        edit: UnivEdit,
        create: UnivCreate,
      };
    case TABLE_NAMES.AcceptanceRates:
      return {
        list: AcceptanceRateList,
        show: AcceptanceRateShow,
        edit: AcceptanceRateEdit,
        create: AcceptanceRateCreate,
      };
    case TABLE_NAMES.ApplicationFees:
      return {
        list: ApplicationFeeList,
        show: ApplicationFeeShow,
        edit: ApplicationFeeEdit,
        create: ApplicationFeeCreate,
      };
    case TABLE_NAMES.Deadlines:
      return {
        list: DeadlineList,
        show: DeadlineShow,
        edit: DeadlineEdit,
        create: DeadlineCreate,
      };
    case TABLE_NAMES.Certifications:
      return {
        list: CertificationList,
        show: CertificationShow,
        edit: CertificationEdit,
        create: CertificationCreate,
      };
    case TABLE_NAMES.Degrees:
      return {
        list: DegreeList,
        show: DegreeShow,
        edit: DegreeEdit,
        create: DegreeCreate,
      };
    case TABLE_NAMES.Majors:
      return {
        list: MajorList,
        show: MajorShow,
        edit: MajorEdit,
        create: MajorCreate2,
      };
    case TABLE_NAMES.Rankings:
      return {
        list: RankingList,
        show: RankingShow,
        edit: RankingEdit,
        create: RankingCreate,
      };
    case TABLE_NAMES.RequiredExams:
      return {
        list: RequiredExamList,
        show: RequiredExamShow,
        edit: RequiredExamEdit,
        create: RequiredExamCreate,
      };
    case TABLE_NAMES.Scholarships:
      return {
        list: ScholarshipList,
        show: ScholarshipShow,
        edit: ScholarshipEdit,
        create: ScholarshipCreate,
      };
    case TABLE_NAMES.TuitionFees:
      return {
        list: TuitionFeeList,
        show: TuitionFeeShow,
        edit: TuitionFeeEdit,
        create: TuitionFeeCreate,
      };
    case TABLE_NAMES.UniversityTypes:
      return {
        list: UnivTypeList,
        show: UnivTypeShow,
        edit: UnivTypeEdit,
        create: UnivTypeCreate,
      };

    // sesisons
    case TABLE_NAMES.Sessions:
      return { list: SessionList, show: SessionShow, edit: SessionEdit };
    case TABLE_NAMES.Calendars:
      return { list: CalendarList, show: CalendarShow, edit: CalendarEdit };
    case TABLE_NAMES.SessionCancels:
      return {
        list: SessionCancelList,
        show: SessionCancelShow,
        edit: SessionCancelEdit,
      };

    // events
    case TABLE_NAMES.Events:
      return {
        list: EventList,
        show: EventShow,
        edit: EventEdit,
        create: EventCreate,
      };
    case TABLE_NAMES.AdditionalEventFormsResponses:
      return {
        list: ExtraFormResponseList,
        show: ExtraFormResponseShow,
        edit: ExtraFormResponseEdit,
      };
    case TABLE_NAMES.AdditionalEventForms:
      return { list: ExtraFormList, show: ExtraFormShow, edit: ExtraFormEdit };
    case TABLE_NAMES.Applications:
      return {
        list: ApplicationList,
        show: ApplicationShow,
        edit: ApplicationEdit,
      };
    case TABLE_NAMES.Essays:
      return { list: EssayList, show: EssayShow, edit: EssayEdit };
    case TABLE_NAMES.EventForms:
      return { list: EventFormList, show: EventFormShow, edit: EventFormEdit };
    case TABLE_NAMES.UserEssays:
      return { list: UserEssayList, show: UserEssayShow, edit: UserEssayEdit };

    // misc
    case TABLE_NAMES.Currencies:
      return { list: CurrencyList, show: CurrencyShow, edit: CurrencyEdit };
    case TABLE_NAMES.Links:
      return {
        list: LinkList,
        show: LinkShow,
        edit: LinkEdit,
        create: LinkCreate,
      };
    case TABLE_NAMES.Locations:
      return {
        list: LocationList,
        show: LocationShow,
        edit: LocationEdit,
        create: LocationCreate,
      };
    case TABLE_NAMES.Media:
      return { list: MediaList, show: MediaShow, edit: MediaEdit };
    case TABLE_NAMES.Reports:
      return { list: ReportList, show: ReportShow, edit: ReportEdit };
    case TABLE_NAMES.Reviews:
      return { list: ReviewList, show: ReviewShow, edit: ReviewEdit };

    case TABLE_NAMES.Payments:
      return {
        list: PaymentList,
        show: PaymentShow,
        edit: PaymentEdit,
        create: null,
      };
    case TABLE_NAMES.PaymentPlans:
      return {
        list: PaymentPlanList,
        show: PaymentPlanShow,
        edit: PaymentPlanEdit,
        create: null,
      };
    case TABLE_NAMES.Bookings:
      return {
        list: BookingList,
        show: BookingShow,
        edit: BookingEdit,
        create: null,
      };
    case TABLE_NAMES.EventBookings:
      return {
        list: EventBookingList,
        show: EventBookingShow,
        edit: EventBookingEdit,
        create: null,
      };
    case TABLE_NAMES.Discounts:
      return {
        list: ListGuesser,
        show: ShowGuesser,
        edit: EditGuesser as any,
        create: null,
      };
    case TABLE_NAMES.Blogs:
      return {
        list: BlogList,
        show: BlogShow,
        edit: BlogEdit,
        create: BlogCreate,
      };
    default:
      return { list: null, show: null, edit: null };
  }
};
