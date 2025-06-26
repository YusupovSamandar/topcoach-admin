/* eslint-disable */
/* tslint:disable */
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export enum LoginMethod {
  Email = "email",
  Google = "google",
}

export enum UserRole {
  Student = "Student",
  Mentor = "Mentor",
}

export interface SocialsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  instagram?: string | null;
  facebook?: string | null;
  twitter?: string | null;
  whatsapp?: string | null;
  telegram?: string | null;
  linkedin?: string | null;
}

export interface ContactsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  website: string;
  emails: string[];
  phoneNumbers: string[];
  socials: SocialsSchema;
}

export enum MediaEnum {
  Image = "image",
  Video = "video",
  Gif = "gif",
  Docx = "docx",
  Pdf = "pdf",
}

export interface MediaSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  url: string;
  type: MediaEnum;
  tags: string[];
}

export interface ProfilesSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  name: string;
  role: UserRole;
  /**
   * Overall rating of the user (0-5)
   * @min 0
   * @max 5
   */
  overallRating: number;
  contacts: ContactsSchema;
  location: object;
  /** Mentor Profile Images/Videos */
  media: MediaSchema[];
  profileComplete: boolean;
}

export enum RoleEnum {
  Owner = "Owner",
  Admin = "Admin",
  ContentManager = "Content Manager",
  User = "User",
}

export enum MentorProfileStatusEnum {
  Pending = "pending",
  Accepted = "accepted",
  Rejected = "rejected",
}

export enum MentorExperienceLevel {
  Junior = "junior",
  Senior = "senior",
  Expert = "expert",
  Probono = "probono",
}

export interface MentorProfilesSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  title: string;
  summary: string;
  university: string;
  major: string;
  /** Languages that mentor can speak */
  languages: string[] | null;
  mentorshipValue: string;
  mentoringExperience: string;
  background?: string;
  status: MentorProfileStatusEnum;
  level: MentorExperienceLevel;
  force: boolean;
  initialSessions: number;
  /** University start date in YYYY-MM format */
  universityStartDate: string;
  /** University end date in YYYY-MM format */
  universityEndDate: string;
}

export interface ReviewsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  rating: number;
  summary: string;
  reviewer: object;
  reviewee: object;
  session: object;
}

export enum SessionTypeEnum {
  Individual30M = "individual30m",
  Group = "Group",
  Individual60M = "individual60m",
}

export interface SessionCancelsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  reason: string;
}

export interface CalendarsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  status: string;
  eventLink: string;
  meetingLink: string;
  summary: string;
}

export interface SessionsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  type: SessionTypeEnum;
  /** @format date-time */
  date: string;
  maxParticipants: number;
  cancelStatus: SessionCancelsSchema;
  media: object;
  mentor: object;
  participants: string[];
  comments: any[];
  reviews: ReviewsSchema;
  calendarInfo: CalendarsSchema;
  bookings: string[];
}

export interface ReportsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  comment: string;
  reasons: string[];
}

export enum PaymentStatusEnum {
  Pending = "pending",
  Success = "success",
  Rejected = "rejected",
  Refunded = "refunded",
}

export enum PaymentMethodEnum {
  Click = "click",
  Payme = "payme",
  Atmos = "atmos",
}

export interface PaymentsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  amount: number;
  status: PaymentStatusEnum;
  transactionId: string;
  type: string;
  notes: string;
  method: PaymentMethodEnum;
}

export enum UniversitySectorEnum {
  Public = "public",
  Private = "private",
}

export interface CurrenciesSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  name: string;
  symbol: string;
}

export interface ApplicationFeesSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  fee: number;
  /** Multilingual content (display value) */
  notes: string | null | TranslationDto;
  currency: CurrenciesSchema;
  university: UniversitiesSchema;
}

export interface TuitionFeesSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  fee: number;
  notes: string;
  currency: object;
}

export enum RankEnum {
  QS = "QS",
  THE = "THE",
  ARWU = "ARWU",
  USNWR = "USNWR",
  CWUR = "CWUR",
  NTU = "NTU",
  URAP = "URAP",
  Leiden = "Leiden",
  SCImago = "SCImago",
  RUR = "RUR",
}

export interface RankingsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  type: RankEnum;
  rank: number;
}

export interface AcceptanceRatesSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  rate: number;
  /** Multilingual content (display value) */
  notes: string | null | TranslationDto;
}

export interface UniversityTypesSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  /** Multilingual content (display value) */
  name: string | null | TranslationDto;
  /** Multilingual content (display value) */
  notes: string | null | TranslationDto;
}

export interface LinksSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  name: string;
  url: string;
}

export interface DegreesSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  /** Multilingual content (display value) */
  name: string | null | TranslationDto;
  /** Multilingual content (display value) */
  description: string | null | TranslationDto;
}

export enum MajorTypeEnum {
  Undergraduate = "undergraduate",
  Graduate = "graduate",
}

export interface MajorsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  /** Multilingual content (display value) */
  name: string | null | TranslationDto;
  /** Multilingual content (display value) */
  description: string | null | TranslationDto;
  type: MajorTypeEnum;
}

export interface CertificationsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  name: string;
  max: number;
}

export interface ReqExamsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  name: string;
  /** Multilingual content (display value) */
  description: string | null | TranslationDto;
  certification: CertificationsSchema;
}

export enum ScholarshipsTypesEnum {
  Full = "full",
  Partial = "partial",
  None = "none",
}

export interface ScholarshipsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  type: ScholarshipsTypesEnum;
  /** Multilingual content (display value) */
  name: string | null | TranslationDto;
  url: string;
}

export interface DeadlinesSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  /** @format date-time */
  date: string;
  /** Multilingual content (display value) */
  name: string | null | TranslationDto;
}

export enum ContinentsEnum {
  Africa = "Africa",
  Antarctica = "Antarctica",
  Asia = "Asia",
  Europe = "Europe",
  NorthAmerica = "North America",
  Oceania = "Oceania",
  SouthAmerica = "South America",
}

export interface LocationsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  /** Multilingual content (display value) */
  address: string | null | TranslationDto;
  zipcode: string;
  /** Multilingual content (display value) */
  region: string | null | TranslationDto;
  /** Multilingual content (display value) */
  country: string | null | TranslationDto;
  continent: ContinentsEnum;
  coordinates: string[];
  url: string;
}

export interface UniversitiesSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  /** Multilingual content (display value) */
  name: string | null | TranslationDto;
  /** Multilingual content (display value) */
  description: string | null | TranslationDto;
  /** Multilingual content (display value) */
  summary: string | null | TranslationDto;
  /** Multilingual content (display value) */
  notes: string | null | TranslationDto;
  establishedIn: string;
  /** @example {"en":{"blocks":[{"type":"paragraph","data":{"text":"English content"}}]},"uz":{"blocks":[{"type":"paragraph","data":{"text":"Uzbek content"}}]},"ru":{"blocks":[{"type":"paragraph","data":{"text":"Russian content"}}]},"kk":{"blocks":[{"type":"paragraph","data":{"text":"Kazakh content"}}]}} */
  content:
    | {
        time?: string;
        blocks?: {
          id?: string;
          type?: string;
          data?: {
            text?: string;
            level?: number;
            style?: string;
            url?: string;
            caption?: string;
            alignment?: string;
          };
        };
        version?: string;
      }
    | RichTextTranslationDto;
  sector: UniversitySectorEnum;
  applicationFees: ApplicationFeesSchema[];
  tuitionFees: TuitionFeesSchema[];
  rankings: RankingsSchema[];
  acceptanceRates: AcceptanceRatesSchema[];
  universityTypes: UniversityTypesSchema[];
  links: LinksSchema[];
  degrees: DegreesSchema[];
  majors: MajorsSchema[];
  media: MediaSchema[];
  requiredExams: ReqExamsSchema[];
  scholarships: ScholarshipsSchema[];
  deadlines: DeadlinesSchema[];
  location: LocationsSchema;
  contacts: ContactsSchema;
  users: string[];
  selectedBy: string[];
}

export enum BookingStatusEnum {
  Pending = "pending",
  Active = "active",
  Inactive = "inactive",
}

export interface BookingsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  status: BookingStatusEnum;
  sessions: SessionsSchema;
  mentor: object;
  student: object;
  payments: PaymentsSchema;
  paymentPlan: object;
}

export enum DiscountType {
  PERCENTAGE = "PERCENTAGE",
  FIXED_AMOUNT = "FIXED_AMOUNT",
}

export interface UserDiscountsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  discount: object;
}

export interface DiscountsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  code: string;
  type: DiscountType;
  value: number;
  isActive: boolean;
  /** @format date-time */
  expiryDate: string;
  maxUses: number;
  usesCount: number;
  userDiscounts: UserDiscountsSchema[];
  eventBookings: EventBookingsSchema[];
}

export enum EventFormTypeEnum {
  Undergraduate = "undergraduate",
  Postgraduate = "postgraduate",
}

export interface EventsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  /** Multilingual content (display value) */
  title: string | null | TranslationDto;
  /** Multilingual content (display value) */
  summary: string | null | TranslationDto;
  /** @format date-time */
  startDate: string;
  /** @format date-time */
  endDate: string;
  /** @format date-time */
  deadline: string;
  price: number;
  /** @format date-time */
  applicationStartDate: string;
  /** @example {"en":{"blocks":[{"type":"paragraph","data":{"text":"English content"}}]},"uz":{"blocks":[{"type":"paragraph","data":{"text":"Uzbek content"}}]},"ru":{"blocks":[{"type":"paragraph","data":{"text":"Russian content"}}]},"kk":{"blocks":[{"type":"paragraph","data":{"text":"Kazakh content"}}]}} */
  content:
    | {
        time?: string;
        blocks?: {
          id?: string;
          type?: string;
          data?: {
            text?: string;
            level?: number;
            style?: string;
            url?: string;
            caption?: string;
            alignment?: string;
          };
        };
        version?: string;
      }
    | RichTextTranslationDto;
  /** Locations list */
  locations: LocationsSchema[];
  forms: any[][];
  media: MediaSchema[];
}

export enum EventInputTypeEnum {
  Text = "Text",
  LargeText = "LargeText",
  File = "File",
  Image = "Image",
  Date = "Date",
  MultipleChoice = "multipleChoice",
  SingleChoice = "singleChoice",
}

export interface AdditionalEventFormsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  label: object;
  notes: object;
  inputType: EventInputTypeEnum;
  options: string[];
}

export enum ApplicationStatusEnum {
  Draft = "draft",
  Pending = "pending",
  Rejected = "rejected",
  Successful = "successful",
}

export interface ApplicationsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  fullName: string;
  /** @format date-time */
  birthDate: string;
  jshshir: string;
  passportNumber: string;
  passportIssuingAuthority: string;
  region: string;
  parentFullName: string;
  parentPhoneNumber: string;
  parentEmail: string;
  emergencyContact: string;
  country: string;
  /** @default "pending" */
  status: ApplicationStatusEnum;
  useressays: string[];
  additionalFormResponses: string[];
}

export interface EssaysSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  title: string;
  maxWordLimit: number;
}

export interface EventFormsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  type: EventFormTypeEnum;
  prices: {
    residents?: number;
    nonresidents?: number;
  };
  event: EventsSchema;
  additionalForms: AdditionalEventFormsSchema[];
  applications: ApplicationsSchema[];
  essays: EssaysSchema[];
  bookings: EventBookingsSchema[];
}

export interface EventBookingsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  status: BookingStatusEnum;
  appliedDiscount: DiscountsSchema;
  user: object;
  payments: object;
  eventForm: EventFormsSchema;
}

export interface BillingCardsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  last4Digits: string;
  method: PaymentMethodEnum;
  isDefault: boolean;
  user: object;
}

export interface UsersSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  email: string;
  loginMethod: LoginMethod;
  phoneNumber?: string | null;
  aiSearchLimit: number;
  profile: ProfilesSchema;
  managementRole: RoleEnum;
  mentorProfile: MentorProfilesSchema;
  givenReviews: ReviewsSchema[];
  receivedReviews: ReviewsSchema[];
  /** This is the list of sessions mentor has, if user's a mentor */
  sessions: SessionsSchema[];
  /** User's joined sessions as a student */
  joinedSessions: SessionsSchema[];
  reports: ReportsSchema[];
  receivedReports: ReportsSchema[];
  payments: PaymentsSchema[];
  applications: string[];
  likedUniversities: UniversitiesSchema[];
  studentBookings: BookingsSchema[];
  eventBookings: EventBookingsSchema[];
  mentorBookings: BookingsSchema[];
  billingCards: BillingCardsSchema[];
  selectedUniversities: UniversitiesSchema[];
  userDiscounts: UserDiscountsSchema[];
}

export interface SessionStatsDto {
  totalSessions: number;
  totalCompletedSessions: number;
  upcomingSessions: SessionsSchema[];
  totalMunites: number;
}

export interface UserDetailsResponseDto {
  email: string;
  phoneNumber?: string | null;
  profile: ProfilesSchema;
  mentorProfile: MentorProfilesSchema;
  sessionStats: SessionStatsDto;
}

export interface UpdateUserDto {
  phoneNumber?: string | null;
  profile?: ProfilesSchema;
  mentorProfile?: MentorProfilesSchema;
  selectedUniversities?: UniversitiesSchema[];
}

export interface UpdateProfileImageDto {
  /** @format binary */
  profileImage: File;
}

export interface UpdateProfileResDto {
  message: string;
  /** Array of uploaded media IDs */
  media: {
    /**
     * @format uuid
     * @example "123e4567-e89b-12d3-a456-426614174000"
     */
    id?: string;
  }[];
}

export enum MEDIA_TAGS {
  IntroVideo = "intro_video",
  ProfilePicture = "profile_picture",
  FreeTrialVideo = "free_trial_video",
  General = "general",
  DemoLession = "demo_lession",
}

export interface UpdateMentorVideosDto {
  /** @format binary */
  video: File;
  tags: MEDIA_TAGS[];
}

export interface GetMeResDto {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  email: string;
  loginMethod: LoginMethod;
  phoneNumber?: string | null;
  aiSearchLimit: number;
  profile: ProfilesSchema;
  managementRole: RoleEnum;
  mentorProfile: MentorProfilesSchema;
  givenReviews: ReviewsSchema[];
  receivedReviews: ReviewsSchema[];
  /** This is the list of sessions mentor has, if user's a mentor */
  sessions: SessionsSchema[];
  /** User's joined sessions as a student */
  joinedSessions: SessionsSchema[];
  reports: ReportsSchema[];
  receivedReports: ReportsSchema[];
  payments: PaymentsSchema[];
  applications: string[];
  likedUniversities: UniversitiesSchema[];
  studentBookings: BookingsSchema[];
  eventBookings: EventBookingsSchema[];
  mentorBookings: BookingsSchema[];
  billingCards: BillingCardsSchema[];
  selectedUniversities: UniversitiesSchema[];
  userDiscounts: UserDiscountsSchema[];
  hasGoogleCredentials: boolean;
}

export interface CheckEmailDto {
  email: string;
}

export interface MentorsResponseDto {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  email: string;
  phoneNumber?: string | null;
  profile: ProfilesSchema;
  managementRole: RoleEnum;
  mentorProfile: MentorProfilesSchema;
  numberOfSessions: number;
  totalMinutes: number;
}

export interface ReportUserDto {
  subjectId: string;
  reasons: string[];
  comment?: string;
}

export enum TABLE_NAMES {
  Users = "users",
  Profiles = "profiles",
  BillingCards = "billing_cards",
  UserVerifications = "user_verifications",
  UsersPasswords = "users_passwords",
  SmsVerifications = "sms_verifications",
  ResetPasswords = "reset_passwords",
  UserTokens = "user_tokens",
  Media = "media",
  Locations = "locations",
  Contacts = "contacts",
  Socials = "socials",
  Currencies = "currencies",
  Universities = "universities",
  UserAiQueries = "user_ai_queries",
  ApplicationFees = "application_fees",
  TuitionFees = "tuition_fees",
  Rankings = "rankings",
  UniversityTypes = "university_types",
  Degrees = "degrees",
  Majors = "majors",
  Exams = "exams",
  RequiredExams = "required_exams",
  Scholarships = "scholarships",
  Deadlines = "deadlines",
  AcceptanceRates = "acceptance_rates",
  Links = "links",
  Certifications = "certifications",
  MentorProfiles = "mentor_profiles",
  Reports = "reports",
  Reviews = "reviews",
  SessionCancels = "session_cancels",
  Sessions = "sessions",
  Calendars = "calendars",
  Payments = "payments",
  PaymentPlans = "payment_plans",
  Discounts = "discounts",
  UserDiscounts = "user_discounts",
  Bookings = "bookings",
  EventBookings = "event_bookings",
  Events = "events",
  Essays = "essays",
  Applications = "applications",
  UserEssays = "user_essays",
  EventForms = "event_forms",
  AdditionalEventForms = "additional_event_forms",
  AdditionalEventFormsResponses = "additional_event_forms_responses",
  Blogs = "blogs",
}

export enum PermissionEnum {
  CreateOwn = "createOwn",
  CreateAny = "createAny",
  ReadOwn = "readOwn",
  ReadAny = "readAny",
  UpdateOwn = "updateOwn",
  UpdateAny = "updateAny",
  DeleteOwn = "deleteOwn",
  DeleteAny = "deleteAny",
}

export interface CanAccessDto {
  canAccess: boolean;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface UserTokens {
  /**
   * JWT access token
   * @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   */
  access: string;
  /**
   * JWT refresh token
   * @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   */
  refresh: string;
}

export interface LoginResponseDto {
  message: string;
  /** User tokens */
  user: UserTokens;
}

export interface SocialsDto {
  instagram?: string | null;
  facebook?: string | null;
  twitter?: string | null;
  whatsapp?: string | null;
  telegram?: string | null;
}

export interface MentorProfileBaseDto {
  university: string;
  major: string;
  /** Languages that mentor can speak */
  languages: string[] | null;
  mentorshipValue: string;
  mentoringExperience: string;
  background?: string;
  /** University start date in YYYY-MM format */
  universityStartDate: string;
  /** University end date in YYYY-MM format */
  universityEndDate: string;
}

export interface RegisterMentorEmailDto {
  email: string;
  phoneNumber?: string | null;
  name: string;
  password: string;
  socials?: SocialsDto;
  mentorProfile: MentorProfileBaseDto;
  selectedUniversities?: string[];
  /** @format binary */
  image: File;
}

export interface RegisterStudentEmailDto {
  email: string;
  phoneNumber?: string | null;
  name: string;
  password: string;
  socials?: SocialsDto;
  /** @format binary */
  image?: File;
}

export interface ResendCodeDto {
  phoneNumber: string;
}

export interface ResendEmailDto {
  email: string;
}

export interface VerifyPhoneDto {
  phoneNumber: string;
  code: string;
}

export interface CalendarLinkDto {
  /** Google Auth Code access token */
  authCode: string;
}

export interface SMSCallbackDto {
  request_id: string;
  message_id: string;
  user_sms_id: string;
  country: string;
  phone_number: string;
  sms_count: string;
  status: string;
  status_date: string;
}

export interface ExchangeTokenDto {
  code: string;
}

export interface ExchangeTokenResDto {
  access: string;
  refresh: string;
}

export interface ResetPasswordDto {
  email: string;
}

export interface ResetPasswordConfirmDto {
  token: string;
  password: string;
}

export interface CreateApplicationDto {
  fullName: string;
  jshshir: string;
  passportNumber: string;
  passportIssuingAuthority: string;
  region: string;
  parentFullName: string;
  parentPhoneNumber: string;
  parentEmail: string;
  emergencyContact: string;
  country: string;
  birthDate: string;
  additionalResponses: string[];
  essays: string[];
  isDraft: boolean;
}

export interface EventsListResponseDto {
  id: string;
  /** Multilingual content (display value) */
  title: string | null | TranslationDto;
  /** @format date-time */
  startDate: string;
  /** @format date-time */
  endDate: string;
}

export interface EventsResponseDto {
  /** List of events */
  data: EventsListResponseDto[];
  count: number;
}

export interface EventSingleParamDto {
  id: string;
}

export enum SortOrderEnum {
  ASC = "ASC",
  DESC = "DESC",
}

export interface PartialTypeClass {
  id?: string;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  /** @format date-time */
  deletedAt?: string;
  status?: BookingStatusEnum;
  appliedDiscount?: DiscountsSchema;
  user?: object;
  payments?: object;
  eventForm?: EventFormsSchema;
}

export interface AdditionalEventFormsResponsesSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  value: string;
  multipleValues: string[];
}

export interface SetManualRateDto {
  /**
   * The 3-letter code of the target currency (e.g., UZS, EUR). Cannot be USD.
   * @minLength 3
   * @maxLength 3
   * @example "UZS"
   */
  targetCurrencyCode: string;
  /**
   * The new exchange rate for 1 USD to the target currency.
   * @example 12850.75
   */
  newRate: number;
}

export interface UpdateCurrencyDto {
  id?: string;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  /** @format date-time */
  deletedAt?: string;
  name?: string;
  symbol?: string;
}

export interface ResetPasswordsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  token: string;
}

export interface SMSVerificationsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
}

export interface UserEssaysSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  content: string;
  aiReviewContent: string;
}

export interface UserTokensSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
}

export interface UsersVerificationSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
}

export interface AddDegreeToUnivDto {
  degreeIds: string[];
}

export interface AddMajorToUnivDto {
  majorIds: string[];
}

export interface AddTypesToUnivDto {
  typeIds: string[];
}

export interface UpdateUnivsDto {
  id?: string;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  /** @format date-time */
  deletedAt?: string;
  /** Multilingual content (display value) */
  name?: string | null | TranslationDto;
  /** Multilingual content (display value) */
  description?: string | null | TranslationDto;
  /** Multilingual content (display value) */
  summary?: string | null | TranslationDto;
  /** Multilingual content (display value) */
  notes?: string | null | TranslationDto;
  establishedIn?: string;
  /** @example {"en":{"blocks":[{"type":"paragraph","data":{"text":"English content"}}]},"uz":{"blocks":[{"type":"paragraph","data":{"text":"Uzbek content"}}]},"ru":{"blocks":[{"type":"paragraph","data":{"text":"Russian content"}}]},"kk":{"blocks":[{"type":"paragraph","data":{"text":"Kazakh content"}}]}} */
  content?:
    | {
        time?: string;
        blocks?: {
          id?: string;
          type?: string;
          data?: {
            text?: string;
            level?: number;
            style?: string;
            url?: string;
            caption?: string;
            alignment?: string;
          };
        };
        version?: string;
      }
    | RichTextTranslationDto;
  sector?: UniversitySectorEnum;
  applicationFees?: ApplicationFeesSchema[];
  tuitionFees?: TuitionFeesSchema[];
  rankings?: RankingsSchema[];
  acceptanceRates?: AcceptanceRatesSchema[];
  universityTypes?: UniversityTypesSchema[];
  links?: LinksSchema[];
  degrees?: DegreesSchema[];
  majors?: MajorsSchema[];
  media?: MediaSchema[];
  requiredExams?: ReqExamsSchema[];
  scholarships?: ScholarshipsSchema[];
  deadlines?: DeadlinesSchema[];
  location?: LocationsSchema;
  contacts?: ContactsSchema;
  users?: string[];
  selectedBy?: string[];
}

export interface CreateUserDto {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  email: string;
  loginMethod: LoginMethod;
  phoneNumber?: string | null;
  aiSearchLimit: number;
  profile: ProfilesSchema;
  managementRole: RoleEnum;
  mentorProfile: MentorProfilesSchema;
  givenReviews: ReviewsSchema[];
  receivedReviews: ReviewsSchema[];
  /** This is the list of sessions mentor has, if user's a mentor */
  sessions: SessionsSchema[];
  /** User's joined sessions as a student */
  joinedSessions: SessionsSchema[];
  reports: ReportsSchema[];
  receivedReports: ReportsSchema[];
  payments: PaymentsSchema[];
  applications: string[];
  likedUniversities: UniversitiesSchema[];
  studentBookings: BookingsSchema[];
  eventBookings: EventBookingsSchema[];
  mentorBookings: BookingsSchema[];
  billingCards: BillingCardsSchema[];
  selectedUniversities: UniversitiesSchema[];
  userDiscounts: UserDiscountsSchema[];
}

export interface UpdateUsersDto {
  id?: string;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  /** @format date-time */
  deletedAt?: string;
  email?: string;
  loginMethod?: LoginMethod;
  phoneNumber?: string | null;
  aiSearchLimit?: number;
  profile?: ProfilesSchema;
  managementRole?: RoleEnum;
  mentorProfile?: MentorProfilesSchema;
  givenReviews?: ReviewsSchema[];
  receivedReviews?: ReviewsSchema[];
  /** This is the list of sessions mentor has, if user's a mentor */
  sessions?: SessionsSchema[];
  /** User's joined sessions as a student */
  joinedSessions?: SessionsSchema[];
  reports?: ReportsSchema[];
  receivedReports?: ReportsSchema[];
  payments?: PaymentsSchema[];
  applications?: string[];
  likedUniversities?: UniversitiesSchema[];
  studentBookings?: BookingsSchema[];
  eventBookings?: EventBookingsSchema[];
  mentorBookings?: BookingsSchema[];
  billingCards?: BillingCardsSchema[];
  selectedUniversities?: UniversitiesSchema[];
  userDiscounts?: UserDiscountsSchema[];
}

export enum PaymentPlanTypeEnum {
  Individual30M = "individual30m",
  Individual60M = "individual60m",
  FullGuidence = "fullGuidence",
  Intensive = "intensive",
}

export interface PaymentPlansSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  minutes: number;
  type: PaymentPlanTypeEnum;
  prices: {
    junior?: number;
    senior?: number;
    expert?: number;
  };
  aiSearchCount: number;
  currency: object;
  bookings: BookingsSchema[];
}

export interface BlogsSchema {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  /** Multilingual content (display value) */
  title: string | null | TranslationDto;
  /** Multilingual content (display value) */
  subtitle: string | null | TranslationDto;
  author: string;
  showOnHomePage: boolean;
  /** @format date-time */
  publishedDate: string;
  /** @example {"en":{"blocks":[{"type":"paragraph","data":{"text":"English content"}}]},"uz":{"blocks":[{"type":"paragraph","data":{"text":"Uzbek content"}}]},"ru":{"blocks":[{"type":"paragraph","data":{"text":"Russian content"}}]},"kk":{"blocks":[{"type":"paragraph","data":{"text":"Kazakh content"}}]}} */
  content:
    | {
        time?: string;
        blocks?: {
          id?: string;
          type?: string;
          data?: {
            text?: string;
            level?: number;
            style?: string;
            url?: string;
            caption?: string;
            alignment?: string;
          };
        };
        version?: string;
      }
    | RichTextTranslationDto;
  media: any[][];
}

export interface CreateSessionDto {
  type: SessionTypeEnum;
  /** @format date-time */
  date: string;
}

export interface CancelSessionDto {
  id: string;
  reason: string;
}

export interface BookSessionDto {
  id: string;
  comment: string;
}

export interface RateSessionDto {
  id: string;
  rating: number;
  comment: string;
}

export enum CardTypeEnum {
  Uzcard = "uzcard",
  Humo = "humo",
  Currency = "currency",
}

export interface BaseCreatePaymentDto {
  cardNumber: string;
  expireDate: string;
  userId: string;
  save: boolean;
  cardType: CardTypeEnum;
  ipAddress: string;
}

export interface CreatePaymentDtoResponse {
  cardToken: string;
}

export interface InitBookingDto {
  cardToken: string;
  smsCode: string;
  sessionId: string;
  mentorId: string;
  planId: string;
  eventFormId: string;
}

export interface DefaultResponseDto {
  message: string;
}

export interface BuySubscriptionDto {
  cardToken: string;
  smsCode: string;
  planId: string;
  mentorId: string;
}

export interface BuySubscriptionResponseDto {
  paymentStatus: PaymentStatusEnum;
  message: string;
  booking: BookingsSchema;
}

export interface CancelPaymentDto {
  paymentId: string;
}

export interface CreateInvoiceDto {
  sessionId: string;
  returnUrl: string;
  planId: string;
  mentorId: string;
  eventFormId: string;
}

export interface GetRedirectUrlSingleResponseDto {
  url: string;
  booking: BookingsSchema;
}

export interface GetPaymentStatusDto {
  paymentId: string;
}

export interface GetAllExchangeRatesResponseDto {
  /** @example "USD" */
  base: string;
  /**
   * An object mapping target currency codes to their rate data.
   * @example {"UZS":{"rate":12850.75,"updatedAt":"2025-05-13T00:02:10.000Z"},"EUR":{"rate":0.92,"updatedAt":"2025-05-13T00:02:10.000Z"}}
   */
  rates: Record<string, GetExchangeRateResponseDetailDto>;
}

export interface GetExchangeRateResponseDetailDto {
  rate: number;
  updatedAt: string;
}

export interface GetExchangeRateResponseDto {
  base: string;
  target: string;
  rate: GetExchangeRateResponseDetailDto;
}

export interface CreateInvoiceSingleDto {
  email: string;
  amount: number;
  eventFormType: string;
}

export interface CreateInvoiceBatchDto {
  invoices: CreateInvoiceSingleDto[];
  eventId: string;
}

export interface UniversitiesItemDto {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  /** Multilingual content (display value) */
  name: string | null | TranslationDto;
  /** Multilingual content (display value) */
  description: string | null | TranslationDto;
  /** Multilingual content (display value) */
  summary: string | null | TranslationDto;
  /** Multilingual content (display value) */
  notes: string | null | TranslationDto;
  establishedIn: string;
  /** @example {"en":{"blocks":[{"type":"paragraph","data":{"text":"English content"}}]},"uz":{"blocks":[{"type":"paragraph","data":{"text":"Uzbek content"}}]},"ru":{"blocks":[{"type":"paragraph","data":{"text":"Russian content"}}]},"kk":{"blocks":[{"type":"paragraph","data":{"text":"Kazakh content"}}]}} */
  content:
    | {
        time?: string;
        blocks?: {
          id?: string;
          type?: string;
          data?: {
            text?: string;
            level?: number;
            style?: string;
            url?: string;
            caption?: string;
            alignment?: string;
          };
        };
        version?: string;
      }
    | RichTextTranslationDto;
  sector: UniversitySectorEnum;
  applicationFees: ApplicationFeesSchema[];
  tuitionFees: TuitionFeesSchema[];
  rankings: RankingsSchema[];
  acceptanceRates: AcceptanceRatesSchema[];
  universityTypes: UniversityTypesSchema[];
  links: LinksSchema[];
  degrees: DegreesSchema[];
  majors: MajorsSchema[];
  media: MediaSchema[];
  requiredExams: ReqExamsSchema[];
  scholarships: ScholarshipsSchema[];
  deadlines: DeadlinesSchema[];
  location: LocationsSchema;
  contacts: ContactsSchema;
  users: string[];
  selectedBy: string[];
  /** Indicates if the user has liked this university */
  isLiked?: boolean;
}

export interface UniversitiesResponseDto {
  /** Universities */
  data: UniversitiesItemDto[];
  /** Total count */
  total: number;
}

export interface BaseMajorsDto {
  /** @format uuid */
  id: string;
  name: string;
  type: MajorTypeEnum;
}

export interface BaseDto {
  /** @format uuid */
  id: string;
  name: string;
}

export interface FiltersDto {
  majors: BaseMajorsDto[];
  degrees: BaseDto[];
  certifications: BaseDto[];
  scholarships: ScholarshipsTypesEnum[];
  continents: ContinentsEnum[];
  sector: UniversitySectorEnum;
}

export interface UnivsListDto {
  id: string;
  /** Multilingual content (display value) */
  name: string | null | TranslationDto;
}

export interface AIAdmissionDTO {
  rate: number;
  sat: string;
  act: string;
}

export interface AIAcademicsDTO {
  gpa: string;
  retention: number;
  graduation: number;
}

export interface AIFinanceDTO {
  cost: string;
  aid: number;
  size: number;
}

export interface AIMajorDTO {
  name: string;
  summary: string;
  match: number;
  rankings: string[];
  keyCourses: string[];
  careerPaths: string[];
  link: string | null;
}

export interface AIUnivDataDTO {
  summary: string;
  location: string;
  admission: AIAdmissionDTO;
  academics: AIAcademicsDTO;
  finance: AIFinanceDTO;
  majors: AIMajorDTO[];
}

export interface AIUnivDTO {
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** @format date-time */
  deletedAt: string;
  /** Multilingual content (display value) */
  name: string | null | TranslationDto;
  /** Multilingual content (display value) */
  description: string | null | TranslationDto;
  /** Multilingual content (display value) */
  summary: string | null | TranslationDto;
  /** Multilingual content (display value) */
  notes: string | null | TranslationDto;
  establishedIn: string;
  /** @example {"en":{"blocks":[{"type":"paragraph","data":{"text":"English content"}}]},"uz":{"blocks":[{"type":"paragraph","data":{"text":"Uzbek content"}}]},"ru":{"blocks":[{"type":"paragraph","data":{"text":"Russian content"}}]},"kk":{"blocks":[{"type":"paragraph","data":{"text":"Kazakh content"}}]}} */
  content:
    | {
        time?: string;
        blocks?: {
          id?: string;
          type?: string;
          data?: {
            text?: string;
            level?: number;
            style?: string;
            url?: string;
            caption?: string;
            alignment?: string;
          };
        };
        version?: string;
      }
    | RichTextTranslationDto;
  sector: UniversitySectorEnum;
  applicationFees: ApplicationFeesSchema[];
  tuitionFees: TuitionFeesSchema[];
  rankings: RankingsSchema[];
  acceptanceRates: AcceptanceRatesSchema[];
  universityTypes: UniversityTypesSchema[];
  links: LinksSchema[];
  degrees: DegreesSchema[];
  majors: MajorsSchema[];
  media: MediaSchema[];
  requiredExams: ReqExamsSchema[];
  scholarships: ScholarshipsSchema[];
  deadlines: DeadlinesSchema[];
  location: LocationsSchema;
  contacts: ContactsSchema;
  users: string[];
  selectedBy: string[];
  aiData: AIUnivDataDTO | null;
  aiSummary: string | null;
}

export interface AIUnivSearchResponseDTO {
  aiId: string;
  data: AIUnivDTO[];
  summary: string;
  total: number;
}

export interface AddToFavoritesResDto {
  /** University added to favorite */
  message: string;
}

export enum MediaRelationName {
  University = "university",
  UserProfile = "userProfile",
  Session = "session",
  Blog = "blog",
}

export interface CreateMediaRequestDto {
  files: File[];
  relationId: string;
  relationName: MediaRelationName;
}

export interface UploadMediaRequestDto {
  files: File[];
}

export interface UploadMediaResponseDto {
  url: string;
  mimetype: string;
}

export interface AnswerDto {
  questionId: string;
  /** Answer score from -2 to 2 */
  answer: number;
}

export interface SubmitAssessmentDto {
  answers: AnswerDto[];
}

export interface TranslationDto {
  /** @example "Hello world" */
  en: string;
  /** @example "Привет мир" */
  ru: string;
  /** @example "Salom dunyo" */
  uz: string;
  /** @example "Сөздік" */
  kk: string;
}

export interface RichTextTranslationDto {
  en: {
    time?: string;
    blocks?: {
      id?: string;
      type?: string;
      data?: {
        text?: string;
        level?: number;
        style?: string;
        url?: string;
        caption?: string;
        alignment?: string;
      };
    };
    version?: string;
  };
  ru: {
    time?: string;
    blocks?: {
      id?: string;
      type?: string;
      data?: {
        text?: string;
        level?: number;
        style?: string;
        url?: string;
        caption?: string;
        alignment?: string;
      };
    };
    version?: string;
  };
  uz: {
    time?: string;
    blocks?: {
      id?: string;
      type?: string;
      data?: {
        text?: string;
        level?: number;
        style?: string;
        url?: string;
        caption?: string;
        alignment?: string;
      };
    };
    version?: string;
  };
  kk: {
    time?: string;
    blocks?: {
      id?: string;
      type?: string;
      data?: {
        text?: string;
        level?: number;
        style?: string;
        url?: string;
        caption?: string;
        alignment?: string;
      };
    };
    version?: string;
  };
}

import type { AxiosInstance, AxiosRequestConfig, AxiosResponse, HeadersDefaults, ResponseType } from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<FullRequestParams, "body" | "method" | "query" | "path">;

export interface ApiConfig<SecurityDataType = unknown> extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({ securityWorker, secure, format, ...axiosConfig }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({ ...axiosConfig, baseURL: axiosConfig.baseURL || "http://localhost/api" });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(params1: AxiosRequestConfig, params2?: AxiosRequestConfig): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method && this.instance.defaults.headers[method.toLowerCase() as keyof HeadersDefaults]) || {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] = property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(key, isFileType ? formItem : this.stringifyFormItem(formItem));
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (type === ContentType.FormData && body && body !== null && typeof body === "object") {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (type === ContentType.Text && body && body !== null && typeof body !== "string") {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title topcoach
 * @version 0.0.1
 * @baseUrl http://localhost/api
 * @contact
 *
 * TopCoach backend API
 */
export class Api<SecurityDataType extends unknown> extends HttpClient<SecurityDataType> {
  health = {
    /**
 * No description
 *
 * @tags Health
 * @name GetHealth
 * @request GET:/health
 * @secure
 * @response `200` `{
  \** @example "ok" *\
    status?: string,
  \** @example {"database":{"status":"up"}} *\
    info?: Record<string,{
    status: string,
    [key: string]: any,

}>,
  \** @example {} *\
    error?: Record<string,{
    status: string,
    [key: string]: any,

}>,
  \** @example {"database":{"status":"up"}} *\
    details?: Record<string,{
    status: string,
    [key: string]: any,

}>,

}` The Health Check is successful
 * @response `503` `{
  \** @example "error" *\
    status?: string,
  \** @example {"database":{"status":"up"}} *\
    info?: Record<string,{
    status: string,
    [key: string]: any,

}>,
  \** @example {"redis":{"status":"down","message":"Could not connect"}} *\
    error?: Record<string,{
    status: string,
    [key: string]: any,

}>,
  \** @example {"database":{"status":"up"},"redis":{"status":"down","message":"Could not connect"}} *\
    details?: Record<string,{
    status: string,
    [key: string]: any,

}>,

}` The Health Check is not successful
 */
    getHealth: (params: RequestParams = {}) =>
      this.request<
        {
          /** @example "ok" */
          status?: string;
          /** @example {"database":{"status":"up"}} */
          info?: Record<
            string,
            {
              status: string;
              [key: string]: any;
            }
          >;
          /** @example {} */
          error?: Record<
            string,
            {
              status: string;
              [key: string]: any;
            }
          >;
          /** @example {"database":{"status":"up"}} */
          details?: Record<
            string,
            {
              status: string;
              [key: string]: any;
            }
          >;
        },
        {
          /** @example "error" */
          status?: string;
          /** @example {"database":{"status":"up"}} */
          info?: Record<
            string,
            {
              status: string;
              [key: string]: any;
            }
          >;
          /** @example {"redis":{"status":"down","message":"Could not connect"}} */
          error?: Record<
            string,
            {
              status: string;
              [key: string]: any;
            }
          >;
          /** @example {"database":{"status":"up"},"redis":{"status":"down","message":"Could not connect"}} */
          details?: Record<
            string,
            {
              status: string;
              [key: string]: any;
            }
          >;
        }
      >({
        path: `/health`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Health
     * @name SimpleHealth
     * @request GET:/health/simple
     * @secure
     * @response `200` `void`
     */
    simpleHealth: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/health/simple`,
        method: "GET",
        secure: true,
        ...params,
      }),
  };
  users = {
    /**
     * No description
     *
     * @tags Users
     * @name GetUsers
     * @summary Get All Users
     * @request GET:/users
     * @secure
     * @response `200` `(UsersSchema)[]` Users fetched successfully
     */
    getUsers: (params: RequestParams = {}) =>
      this.request<UsersSchema[], any>({
        path: `/users`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UpdateProfile
     * @summary Update Own Profile
     * @request PUT:/users
     * @secure
     * @response `200` `UsersSchema` User profile updated successfully
     */
    updateProfile: (data: UpdateUserDto, params: RequestParams = {}) =>
      this.request<UsersSchema, any>({
        path: `/users`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name GetUserById
     * @summary Get User By Id
     * @request GET:/users/user/{id}
     * @secure
     * @response `200` `UserDetailsResponseDto` User Details Fetched
     */
    getUserById: (id: string, params: RequestParams = {}) =>
      this.request<UserDetailsResponseDto, any>({
        path: `/users/user/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UpdateProfileImage
     * @summary Update Profile Image
     * @request POST:/users/update-profile-image
     * @secure
     * @response `200` `UpdateProfileResDto` Profile image updated successfully
     */
    updateProfileImage: (data: UpdateProfileImageDto, params: RequestParams = {}) =>
      this.request<UpdateProfileResDto, any>({
        path: `/users/update-profile-image`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UploadMentorVideos
     * @request POST:/users/mentor/videos
     * @secure
     * @response `200` `void` Video uploaded successfully
     */
    uploadMentorVideos: (data: UpdateMentorVideosDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/users/mentor/videos`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name GetMe
     * @summary Get Own Profile
     * @request GET:/users/me
     * @secure
     * @response `200` `GetMeResDto`
     */
    getMe: (params: RequestParams = {}) =>
      this.request<GetMeResDto, any>({
        path: `/users/me`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name CheckEmail
     * @summary Check Email
     * @request POST:/users/check-email
     * @secure
     * @response `201` `void`
     */
    checkEmail: (data: CheckEmailDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/users/check-email`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name GetMentors
     * @summary Get All Mentors
     * @request GET:/users/mentors
     * @secure
     * @response `200` `(MentorsResponseDto)[]` Mentors Fetched
     */
    getMentors: (params: RequestParams = {}) =>
      this.request<MentorsResponseDto[], any>({
        path: `/users/mentors`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name ReportUser
     * @summary Report User
     * @request POST:/users/report
     * @secure
     * @response `201` `ReportsSchema` User Reported
     */
    reportUser: (data: ReportUserDto, params: RequestParams = {}) =>
      this.request<ReportsSchema, any>({
        path: `/users/report`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name GetBalance
     * @summary Get Mentor Balance
     * @request GET:/users/balance/{mentorId}
     * @secure
     * @response `200` `BookingsSchema` Student Balance Fetched
     */
    getBalance: (mentorId: string, params: RequestParams = {}) =>
      this.request<BookingsSchema, any>({
        path: `/users/balance/${mentorId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name CanAccess
     * @request GET:/users/canAccess
     * @secure
     * @response `200` `CanAccessDto` Can User access the provided resource
     */
    canAccess: (
      query: {
        resource: TABLE_NAMES;
        action: PermissionEnum;
      },
      params: RequestParams = {},
    ) =>
      this.request<CanAccessDto, any>({
        path: `/users/canAccess`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name GetAiQuery
     * @request GET:/users/ai-query/{id}
     * @secure
     * @response `200` `void`
     */
    getAiQuery: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/users/ai-query/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name SendTestEmail
     * @request POST:/users/send-test-email
     * @secure
     * @response `201` `void`
     */
    sendTestEmail: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/users/send-test-email`,
        method: "POST",
        secure: true,
        ...params,
      }),
  };
  auth = {
    /**
     * @description Authenticates a user and returns tokens
     *
     * @tags Auth
     * @name Login
     * @summary Login with email and password
     * @request POST:/auth/login
     * @secure
     * @response `200` `LoginResponseDto` User logged in successfully
     * @response `201` `void` Authenticated
     * @response `401` `void` Unauthenticated
     * @response `500` `void` Internal server error
     */
    login: (data: LoginDto, params: RequestParams = {}) =>
      this.request<LoginResponseDto, void>({
        path: `/auth/login`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name RefreshToken
     * @request POST:/auth/refresh
     * @secure
     * @response `201` `void` New Access & Refresh token created
     * @response `401` `void` Unauthenticated
     * @response `500` `void` Internal server error
     */
    refreshToken: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/auth/refresh`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name Logout
     * @request POST:/auth/logout
     * @secure
     * @response `201` `void` User logged out
     * @response `401` `void` Unauthenticated
     * @response `500` `void` Internal server error
     */
    logout: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/auth/logout`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name RegisterMentorByEmail
     * @request POST:/auth/mentor/register/email
     * @secure
     * @response `201` `void` User registered. Confirmation email sent.
     * @response `500` `void` Internal server error
     */
    registerMentorByEmail: (data: RegisterMentorEmailDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/auth/mentor/register/email`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name RegisterStudentByEmail
     * @request POST:/auth/student/register/email
     * @secure
     * @response `201` `void` User registered. Confirmation email sent.
     * @response `500` `void` Internal server error
     */
    registerStudentByEmail: (data: RegisterStudentEmailDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/auth/student/register/email`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name ResendCode
     * @request POST:/auth/register/resend
     * @secure
     * @response `201` `void` Code sent
     * @response `400` `void` User or user verification not found.
     * @response `500` `void` Internal server error
     */
    resendCode: (data: ResendCodeDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/auth/register/resend`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name ResendEmail
     * @request POST:/auth/resend/email
     * @secure
     * @response `201` `void` Email sent
     * @response `400` `void` User or user verification not found.
     * @response `500` `void` Internal server error
     */
    resendEmail: (data: ResendEmailDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/auth/resend/email`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name VerifyEmail
     * @request GET:/auth/verify/email
     * @secure
     * @response `200` `LoginResponseDto` Email confirmed.
     * @response `403` `void` Email link is expired or invalid
     * @response `404` `void` User email not found
     * @response `500` `void` Internal server error
     */
    verifyEmail: (
      query: {
        token: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<LoginResponseDto, void>({
        path: `/auth/verify/email`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name VerifyPhone
     * @request POST:/auth/verify/phone
     * @secure
     * @response `201` `void` Phone number confirmed
     * @response `400` `void` Code Already Expired or Code Incorrect
     * @response `401` `void` User not found
     * @response `500` `void` Internal server error
     */
    verifyPhone: (data: VerifyPhoneDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/auth/verify/phone`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name GoogleLogin
     * @request GET:/auth/google
     * @secure
     * @response `200` `void`
     */
    googleLogin: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/auth/google`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name GoogleRedirect
     * @request GET:/auth/google/callback
     * @secure
     * @response `200` `void`
     */
    googleRedirect: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/auth/google/callback`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name LinkCalendar
     * @request POST:/auth/google/calendar/link
     * @secure
     * @response `200` `void` Calendar linked
     */
    linkCalendar: (data: CalendarLinkDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/auth/google/calendar/link`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name SmsWebhook
     * @request POST:/auth/sms/callback
     * @secure
     * @response `201` `void` Successfully updated
     * @response `404` `void` Request id not found
     * @response `422` `void` Request Id not provided
     * @response `500` `void` Internal server error
     */
    smsWebhook: (data: SMSCallbackDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/auth/sms/callback`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name ExchangeTokens
     * @request POST:/auth/exchange
     * @secure
     * @response `200` `ExchangeTokenResDto` Tokens exchanged
     * @response `400` `void` Code incorrect or expired
     * @response `500` `void` Internal server error
     */
    exchangeTokens: (data: ExchangeTokenDto, params: RequestParams = {}) =>
      this.request<ExchangeTokenResDto, void>({
        path: `/auth/exchange`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name ResetPassword
     * @request POST:/auth/reset/password
     * @secure
     * @response `201` `void` Password reset link sent
     * @response `404` `void` User not found
     * @response `500` `void` Internal server error
     */
    resetPassword: (data: ResetPasswordDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/auth/reset/password`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name ResetPasswordConfirm
     * @request POST:/auth/reset/password/confirm
     * @secure
     * @response `201` `void` Password reset!
     * @response `400` `void` Token expired or invalid
     * @response `404` `void` User not found
     * @response `500` `void` Internal server error
     */
    resetPasswordConfirm: (data: ResetPasswordConfirmDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/auth/reset/password/confirm`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name CheckFileAccess
     * @request GET:/auth/file-access
     * @secure
     * @response `200` `void`
     */
    checkFileAccess: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/auth/file-access`,
        method: "GET",
        secure: true,
        ...params,
      }),
  };
  camps = {
    /**
     * No description
     *
     * @tags Events
     * @name CampsList
     * @request GET:/camps
     * @secure
     * @response `default` `(EventsResponseDto)[]` List of events
     */
    campsList: (params: RequestParams = {}) =>
      this.request<any, EventsResponseDto[]>({
        path: `/camps`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Events
     * @name RemoveBatch
     * @request DELETE:/camps
     * @secure
     * @response `200` `void`
     */
    removeBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/camps`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Events
     * @name GetCurrentActiveEvent
     * @request GET:/camps/latest
     * @secure
     * @response `default` `EventsSchema`
     */
    getCurrentActiveEvent: (params: RequestParams = {}) =>
      this.request<any, EventsSchema>({
        path: `/camps/latest`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Events
     * @name Apply
     * @request POST:/camps/{id}/apply
     * @secure
     * @response `201` `void`
     */
    apply: (id: string, data: CreateApplicationDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/camps/${id}/apply`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Events
     * @name GetMyEvents
     * @request GET:/camps/me
     * @secure
     * @response `default` `(ApplicationsSchema)[]` List of events
     */
    getMyEvents: (params: RequestParams = {}) =>
      this.request<any, ApplicationsSchema[]>({
        path: `/camps/me`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Events
     * @name CampsDetail
     * @request GET:/camps/{id}
     * @secure
     * @response `default` `EventsResponseDto` Event
     */
    campsDetail: (id: EventSingleParamDto, params: RequestParams = {}) =>
      this.request<any, EventsResponseDto>({
        path: `/camps/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),
  };
  admin = {
    /**
     * No description
     *
     * @tags Admin
     * @name Login
     * @request POST:/admin/auth/login
     * @secure
     * @response `200` `LoginResponseDto` User logged in successfully
     * @response `401` `void` Unauthenticated
     * @response `500` `void` Internal server error
     */
    login: (data: LoginDto, params: RequestParams = {}) =>
      this.request<LoginResponseDto, void>({
        path: `/admin/auth/login`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-acceptance-rates
     * @name Accrates
     * @request GET:/admin/acceptance-rates
     * @secure
     * @response `200` `void`
     */
    accrates: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/acceptance-rates`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-acceptance-rates
     * @name AccRatesCreate
     * @request POST:/admin/acceptance-rates
     * @secure
     * @response `default` `AcceptanceRatesSchema`
     */
    accRatesCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, AcceptanceRatesSchema>({
        path: `/admin/acceptance-rates`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-acceptance-rates
     * @name AccratesBulkUpdate
     * @request PUT:/admin/acceptance-rates
     * @secure
     * @response `200` `void`
     */
    accratesBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/acceptance-rates`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-acceptance-rates
     * @name AccratesRemoveBatch
     * @request DELETE:/admin/acceptance-rates
     * @secure
     * @response `200` `void`
     */
    accratesRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/acceptance-rates`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-acceptance-rates
     * @name AccRatesUpdate
     * @request PUT:/admin/acceptance-rates/{id}
     * @secure
     * @response `default` `AcceptanceRatesSchema`
     */
    accRatesUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, AcceptanceRatesSchema>({
        path: `/admin/acceptance-rates/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-acceptance-rates
     * @name AccratesFindOne
     * @request GET:/admin/acceptance-rates/{id}
     * @secure
     * @response `200` `void`
     */
    accratesFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/acceptance-rates/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-acceptance-rates
     * @name AccratesRemove
     * @request DELETE:/admin/acceptance-rates/{id}
     * @secure
     * @response `200` `void`
     */
    accratesRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/acceptance-rates/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addFormResponse
     * @name Addresponses
     * @request GET:/admin/form/additional/responses
     * @secure
     * @response `200` `void`
     */
    addresponses: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/form/additional/responses`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addFormResponse
     * @name AddresponsesCreate
     * @request POST:/admin/form/additional/responses
     * @secure
     * @response `201` `void`
     */
    addresponsesCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/form/additional/responses`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addFormResponse
     * @name AddresponsesBulkUpdate
     * @request PUT:/admin/form/additional/responses
     * @secure
     * @response `200` `void`
     */
    addresponsesBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/form/additional/responses`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addFormResponse
     * @name AddresponsesRemoveBatch
     * @request DELETE:/admin/form/additional/responses
     * @secure
     * @response `200` `void`
     */
    addresponsesRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/form/additional/responses`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addFormResponse
     * @name AddResponsesUpdate
     * @request PUT:/admin/form/additional/responses/{id}
     * @secure
     * @response `default` `AdditionalEventFormsResponsesSchema`
     */
    addResponsesUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, AdditionalEventFormsResponsesSchema>({
        path: `/admin/form/additional/responses/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addFormResponse
     * @name AddresponsesFindOne
     * @request GET:/admin/form/additional/responses/{id}
     * @secure
     * @response `200` `void`
     */
    addresponsesFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/form/additional/responses/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addFormResponse
     * @name AddresponsesRemove
     * @request DELETE:/admin/form/additional/responses/{id}
     * @secure
     * @response `200` `void`
     */
    addresponsesRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/form/additional/responses/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addForms
     * @name Additionalform
     * @request GET:/admin/addForms
     * @secure
     * @response `200` `void`
     */
    additionalform: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/addForms`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addForms
     * @name AdditionalformCreate
     * @request POST:/admin/addForms
     * @secure
     * @response `201` `void`
     */
    additionalformCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/addForms`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addForms
     * @name AdditionalformBulkUpdate
     * @request PUT:/admin/addForms
     * @secure
     * @response `200` `void`
     */
    additionalformBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/addForms`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addForms
     * @name AdditionalformRemoveBatch
     * @request DELETE:/admin/addForms
     * @secure
     * @response `200` `void`
     */
    additionalformRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/addForms`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addForms
     * @name AddFormsUpdate
     * @request PUT:/admin/addForms/{id}
     * @secure
     * @response `default` `AdditionalEventFormsSchema`
     */
    addFormsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, AdditionalEventFormsSchema>({
        path: `/admin/addForms/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addForms
     * @name AdditionalformFindOne
     * @request GET:/admin/addForms/{id}
     * @secure
     * @response `200` `void`
     */
    additionalformFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/addForms/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-addForms
     * @name AdditionalformRemove
     * @request DELETE:/admin/addForms/{id}
     * @secure
     * @response `200` `void`
     */
    additionalformRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/addForms/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-app-fees
     * @name Appfees
     * @request GET:/admin/application-fees
     * @secure
     * @response `200` `void`
     */
    appfees: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/application-fees`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-app-fees
     * @name AppFeesCreate
     * @request POST:/admin/application-fees
     * @secure
     * @response `default` `ApplicationFeesSchema`
     */
    appFeesCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ApplicationFeesSchema>({
        path: `/admin/application-fees`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-app-fees
     * @name AppfeesBulkUpdate
     * @request PUT:/admin/application-fees
     * @secure
     * @response `200` `void`
     */
    appfeesBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/application-fees`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-app-fees
     * @name AppfeesRemoveBatch
     * @request DELETE:/admin/application-fees
     * @secure
     * @response `200` `void`
     */
    appfeesRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/application-fees`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-app-fees
     * @name AppFeesUpdate
     * @request PUT:/admin/application-fees/{id}
     * @secure
     * @response `default` `ApplicationFeesSchema`
     */
    appFeesUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ApplicationFeesSchema>({
        path: `/admin/application-fees/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-app-fees
     * @name AppfeesFindOne
     * @request GET:/admin/application-fees/{id}
     * @secure
     * @response `200` `void`
     */
    appfeesFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/application-fees/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-app-fees
     * @name AppfeesRemove
     * @request DELETE:/admin/application-fees/{id}
     * @secure
     * @response `200` `void`
     */
    appfeesRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/application-fees/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-applications
     * @name ApplicationsFindOne
     * @request GET:/admin/applications/{id}
     * @secure
     * @response `200` `void`
     */
    applicationsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/applications/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-applications
     * @name ApplicationsUpdate
     * @request PUT:/admin/applications/{id}
     * @secure
     * @response `default` `ApplicationsSchema`
     */
    applicationsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ApplicationsSchema>({
        path: `/admin/applications/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-applications
     * @name ApplicationsRemove
     * @request DELETE:/admin/applications/{id}
     * @secure
     * @response `200` `void`
     */
    applicationsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/applications/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-applications
     * @name ApplicationsExport
     * @request GET:/admin/applications/export/{eventId}
     * @secure
     * @response `200` `void`
     */
    applicationsExport: (eventId: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/applications/export/${eventId}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-applications
     * @name Applications
     * @request GET:/admin/applications
     * @secure
     * @response `200` `void`
     */
    applications: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/applications`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-applications
     * @name ApplicationsCreate
     * @request POST:/admin/applications
     * @secure
     * @response `201` `void`
     */
    applicationsCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/applications`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-applications
     * @name ApplicationsBulkUpdate
     * @request PUT:/admin/applications
     * @secure
     * @response `200` `void`
     */
    applicationsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/applications`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-applications
     * @name ApplicationsRemoveBatch
     * @request DELETE:/admin/applications
     * @secure
     * @response `200` `void`
     */
    applicationsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/applications`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-calendar
     * @name Calendars
     * @request GET:/admin/calendar
     * @secure
     * @response `200` `void`
     */
    calendars: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/calendar`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-calendar
     * @name CalendarsCreate
     * @request POST:/admin/calendar
     * @secure
     * @response `201` `void`
     */
    calendarsCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/calendar`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-calendar
     * @name CalendarsBulkUpdate
     * @request PUT:/admin/calendar
     * @secure
     * @response `200` `void`
     */
    calendarsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/calendar`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-calendar
     * @name CalendarsRemoveBatch
     * @request DELETE:/admin/calendar
     * @secure
     * @response `200` `void`
     */
    calendarsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/calendar`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-calendar
     * @name CalendarUpdate
     * @request PUT:/admin/calendar/{id}
     * @secure
     * @response `default` `CalendarsSchema`
     */
    calendarUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, CalendarsSchema>({
        path: `/admin/calendar/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-calendar
     * @name CalendarsFindOne
     * @request GET:/admin/calendar/{id}
     * @secure
     * @response `200` `void`
     */
    calendarsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/calendar/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-calendar
     * @name CalendarsRemove
     * @request DELETE:/admin/calendar/{id}
     * @secure
     * @response `200` `void`
     */
    calendarsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/calendar/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-certs
     * @name Certs
     * @request GET:/admin/certifications
     * @secure
     * @response `200` `void`
     */
    certs: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/certifications`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-certs
     * @name CertsCreate
     * @request POST:/admin/certifications
     * @secure
     * @response `default` `CertificationsSchema`
     */
    certsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, CertificationsSchema>({
        path: `/admin/certifications`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-certs
     * @name CertsBulkUpdate
     * @request PUT:/admin/certifications
     * @secure
     * @response `200` `void`
     */
    certsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/certifications`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-certs
     * @name CertsRemoveBatch
     * @request DELETE:/admin/certifications
     * @secure
     * @response `200` `void`
     */
    certsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/certifications`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-certs
     * @name CertsUpdate
     * @request PUT:/admin/certifications/{id}
     * @secure
     * @response `default` `CertificationsSchema`
     */
    certsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, CertificationsSchema>({
        path: `/admin/certifications/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-certs
     * @name CertsFindOne
     * @request GET:/admin/certifications/{id}
     * @secure
     * @response `200` `void`
     */
    certsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/certifications/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-certs
     * @name CertsRemove
     * @request DELETE:/admin/certifications/{id}
     * @secure
     * @response `200` `void`
     */
    certsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/certifications/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-contacts
     * @name Contacts
     * @request GET:/admin/contacts
     * @secure
     * @response `200` `void`
     */
    contacts: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/contacts`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-contacts
     * @name ContactsCreate
     * @request POST:/admin/contacts
     * @secure
     * @response `default` `ContactsSchema`
     */
    contactsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ContactsSchema>({
        path: `/admin/contacts`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-contacts
     * @name ContactsBulkUpdate
     * @request PUT:/admin/contacts
     * @secure
     * @response `200` `void`
     */
    contactsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/contacts`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-contacts
     * @name ContactsRemoveBatch
     * @request DELETE:/admin/contacts
     * @secure
     * @response `200` `void`
     */
    contactsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/contacts`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-contacts
     * @name ContactsUpdate
     * @request PUT:/admin/contacts/{id}
     * @secure
     * @response `default` `ContactsSchema`
     */
    contactsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ContactsSchema>({
        path: `/admin/contacts/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-contacts
     * @name ContactsFindOne
     * @request GET:/admin/contacts/{id}
     * @secure
     * @response `200` `void`
     */
    contactsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/contacts/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-contacts
     * @name ContactsRemove
     * @request DELETE:/admin/contacts/{id}
     * @secure
     * @response `200` `void`
     */
    contactsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/contacts/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-currencies
     * @name UpdateExchangeRate
     * @summary Manually set USD-based exchange rate and update plans
     * @request POST:/admin/currencies/exchange-rate
     * @secure
     * @response `200` `void` Rate updated and plans processed successfully.
     * @response `400` `void` Invalid input data (Bad Request).
     * @response `401` `void` Unauthorized.
     * @response `404` `void` Target currency not found.
     * @response `500` `void` Internal server error during update.
     */
    updateExchangeRate: (data: SetManualRateDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/admin/currencies/exchange-rate`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-currencies
     * @name Currency
     * @request GET:/admin/currencies
     * @secure
     * @response `200` `void`
     */
    currency: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/currencies`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-currencies
     * @name CurrenciesCreate
     * @request POST:/admin/currencies
     * @secure
     * @response `default` `CurrenciesSchema`
     */
    currenciesCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, CurrenciesSchema>({
        path: `/admin/currencies`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-currencies
     * @name CurrencyBulkUpdate
     * @request PUT:/admin/currencies
     * @secure
     * @response `200` `void`
     */
    currencyBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/currencies`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-currencies
     * @name CurrencyRemoveBatch
     * @request DELETE:/admin/currencies
     * @secure
     * @response `200` `void`
     */
    currencyRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/currencies`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-currencies
     * @name CurrenciesUpdate
     * @request PUT:/admin/currencies/{id}
     * @secure
     * @response `default` `CurrenciesSchema`
     */
    currenciesUpdate: (id: string, data: UpdateCurrencyDto, params: RequestParams = {}) =>
      this.request<any, CurrenciesSchema>({
        path: `/admin/currencies/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-currencies
     * @name CurrencyFindOne
     * @request GET:/admin/currencies/{id}
     * @secure
     * @response `200` `void`
     */
    currencyFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/currencies/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-currencies
     * @name CurrencyRemove
     * @request DELETE:/admin/currencies/{id}
     * @secure
     * @response `200` `void`
     */
    currencyRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/currencies/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-deadlines
     * @name Deadlines
     * @request GET:/admin/deadlines
     * @secure
     * @response `200` `void`
     */
    deadlines: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/deadlines`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-deadlines
     * @name DeadlinesCreate
     * @request POST:/admin/deadlines
     * @secure
     * @response `default` `DeadlinesSchema`
     */
    deadlinesCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, DeadlinesSchema>({
        path: `/admin/deadlines`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-deadlines
     * @name DeadlinesBulkUpdate
     * @request PUT:/admin/deadlines
     * @secure
     * @response `200` `void`
     */
    deadlinesBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/deadlines`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-deadlines
     * @name DeadlinesRemoveBatch
     * @request DELETE:/admin/deadlines
     * @secure
     * @response `200` `void`
     */
    deadlinesRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/deadlines`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-deadlines
     * @name DeadlinesUpdate
     * @request PUT:/admin/deadlines/{id}
     * @secure
     * @response `default` `DeadlinesSchema`
     */
    deadlinesUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, DeadlinesSchema>({
        path: `/admin/deadlines/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-deadlines
     * @name DeadlinesFindOne
     * @request GET:/admin/deadlines/{id}
     * @secure
     * @response `200` `void`
     */
    deadlinesFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/deadlines/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-deadlines
     * @name DeadlinesRemove
     * @request DELETE:/admin/deadlines/{id}
     * @secure
     * @response `200` `void`
     */
    deadlinesRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/deadlines/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-degrees
     * @name Degrees
     * @request GET:/admin/degrees
     * @secure
     * @response `200` `void`
     */
    degrees: (
      query: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
        id: string;
        /** @format date-time */
        createdAt: any;
        /** @format date-time */
        updatedAt: any;
        /** @format date-time */
        deletedAt: any;
        /** Multilingual content (display value) */
        name: string | null | TranslationDto;
        /** Multilingual content (display value) */
        description: string | null | TranslationDto;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/degrees`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-degrees
     * @name DegreesCreate
     * @request POST:/admin/degrees
     * @secure
     * @response `default` `DegreesSchema`
     */
    degreesCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, DegreesSchema>({
        path: `/admin/degrees`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-degrees
     * @name DegreesBulkUpdate
     * @request PUT:/admin/degrees
     * @secure
     * @response `200` `void`
     */
    degreesBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/degrees`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-degrees
     * @name DegreesRemoveBatch
     * @request DELETE:/admin/degrees
     * @secure
     * @response `200` `void`
     */
    degreesRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/degrees`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-degrees
     * @name DegreesUpdate
     * @request PUT:/admin/degrees/{id}
     * @secure
     * @response `default` `DegreesSchema`
     */
    degreesUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, DegreesSchema>({
        path: `/admin/degrees/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-degrees
     * @name DegreesFindOne
     * @request GET:/admin/degrees/{id}
     * @secure
     * @response `200` `void`
     */
    degreesFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/degrees/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-degrees
     * @name DegreesRemove
     * @request DELETE:/admin/degrees/{id}
     * @secure
     * @response `200` `void`
     */
    degreesRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/degrees/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-essays
     * @name Essays
     * @request GET:/admin/essays
     * @secure
     * @response `200` `void`
     */
    essays: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/essays`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-essays
     * @name EssaysCreate
     * @request POST:/admin/essays
     * @secure
     * @response `default` `EssaysSchema`
     */
    essaysCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, EssaysSchema>({
        path: `/admin/essays`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-essays
     * @name EssaysBulkUpdate
     * @request PUT:/admin/essays
     * @secure
     * @response `200` `void`
     */
    essaysBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/essays`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-essays
     * @name EssaysRemoveBatch
     * @request DELETE:/admin/essays
     * @secure
     * @response `200` `void`
     */
    essaysRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/essays`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-essays
     * @name EssaysUpdate
     * @request PUT:/admin/essays/{id}
     * @secure
     * @response `default` `EssaysSchema`
     */
    essaysUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, EssaysSchema>({
        path: `/admin/essays/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-essays
     * @name EssaysFindOne
     * @request GET:/admin/essays/{id}
     * @secure
     * @response `200` `void`
     */
    essaysFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/essays/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-essays
     * @name EssaysRemove
     * @request DELETE:/admin/essays/{id}
     * @secure
     * @response `200` `void`
     */
    essaysRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/essays/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-events
     * @name EventsFindOne
     * @request GET:/admin/events/{id}
     * @secure
     * @response `200` `void`
     */
    eventsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/events/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-events
     * @name EventsUpdate
     * @request PUT:/admin/events/{id}
     * @secure
     * @response `default` `EventsSchema`
     */
    eventsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, EventsSchema>({
        path: `/admin/events/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-events
     * @name EventsRemove
     * @request DELETE:/admin/events/{id}
     * @secure
     * @response `200` `void`
     */
    eventsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/events/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-events
     * @name EventsCreate
     * @request POST:/admin/events
     * @secure
     * @response `default` `EventsSchema`
     */
    eventsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, EventsSchema>({
        path: `/admin/events`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-events
     * @name Events
     * @request GET:/admin/events
     * @secure
     * @response `200` `void`
     */
    events: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/events`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-events
     * @name EventsBulkUpdate
     * @request PUT:/admin/events
     * @secure
     * @response `200` `void`
     */
    eventsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/events`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-events
     * @name EventsRemoveBatch
     * @request DELETE:/admin/events
     * @secure
     * @response `200` `void`
     */
    eventsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/events`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-forms
     * @name Forms
     * @request GET:/admin/forms
     * @secure
     * @response `200` `void`
     */
    forms: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/forms`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-forms
     * @name FormsCreate
     * @request POST:/admin/forms
     * @secure
     * @response `201` `void`
     */
    formsCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/forms`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-forms
     * @name FormsBulkUpdate
     * @request PUT:/admin/forms
     * @secure
     * @response `200` `void`
     */
    formsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/forms`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-forms
     * @name FormsRemoveBatch
     * @request DELETE:/admin/forms
     * @secure
     * @response `200` `void`
     */
    formsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/forms`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-forms
     * @name FormsUpdate
     * @request PUT:/admin/forms/{id}
     * @secure
     * @response `default` `EventFormsSchema`
     */
    formsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, EventFormsSchema>({
        path: `/admin/forms/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-forms
     * @name FormsFindOne
     * @request GET:/admin/forms/{id}
     * @secure
     * @response `200` `void`
     */
    formsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/forms/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-forms
     * @name FormsRemove
     * @request DELETE:/admin/forms/{id}
     * @secure
     * @response `200` `void`
     */
    formsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/forms/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-links
     * @name Links
     * @request GET:/admin/links
     * @secure
     * @response `200` `void`
     */
    links: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/links`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-links
     * @name LinksCreate
     * @request POST:/admin/links
     * @secure
     * @response `default` `LinksSchema`
     */
    linksCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, LinksSchema>({
        path: `/admin/links`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-links
     * @name LinksBulkUpdate
     * @request PUT:/admin/links
     * @secure
     * @response `200` `void`
     */
    linksBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/links`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-links
     * @name LinksRemoveBatch
     * @request DELETE:/admin/links
     * @secure
     * @response `200` `void`
     */
    linksRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/links`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-links
     * @name LinksUpdate
     * @request PUT:/admin/links/{id}
     * @secure
     * @response `default` `LinksSchema`
     */
    linksUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, LinksSchema>({
        path: `/admin/links/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-links
     * @name LinksFindOne
     * @request GET:/admin/links/{id}
     * @secure
     * @response `200` `void`
     */
    linksFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/links/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-links
     * @name LinksRemove
     * @request DELETE:/admin/links/{id}
     * @secure
     * @response `200` `void`
     */
    linksRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/links/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-locations
     * @name Locations
     * @request GET:/admin/locations
     * @secure
     * @response `200` `void`
     */
    locations: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/locations`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-locations
     * @name LocationsCreate
     * @request POST:/admin/locations
     * @secure
     * @response `default` `LocationsSchema`
     */
    locationsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, LocationsSchema>({
        path: `/admin/locations`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-locations
     * @name LocationsBulkUpdate
     * @request PUT:/admin/locations
     * @secure
     * @response `200` `void`
     */
    locationsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/locations`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-locations
     * @name LocationsRemoveBatch
     * @request DELETE:/admin/locations
     * @secure
     * @response `200` `void`
     */
    locationsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/locations`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-locations
     * @name LocationsUpdate
     * @request PUT:/admin/locations/{id}
     * @secure
     * @response `default` `LocationsSchema`
     */
    locationsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, LocationsSchema>({
        path: `/admin/locations/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-locations
     * @name LocationsFindOne
     * @request GET:/admin/locations/{id}
     * @secure
     * @response `200` `void`
     */
    locationsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/locations/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-locations
     * @name LocationsRemove
     * @request DELETE:/admin/locations/{id}
     * @secure
     * @response `200` `void`
     */
    locationsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/locations/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-majors
     * @name Majors
     * @request GET:/admin/majors
     * @secure
     * @response `200` `void`
     */
    majors: (
      query: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
        id: string;
        /** @format date-time */
        createdAt: any;
        /** @format date-time */
        updatedAt: any;
        /** @format date-time */
        deletedAt: any;
        /** Multilingual content (display value) */
        name: string | null | TranslationDto;
        /** Multilingual content (display value) */
        description: string | null | TranslationDto;
        type: MajorTypeEnum;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/majors`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-majors
     * @name MajorsCreate
     * @request POST:/admin/majors
     * @secure
     * @response `default` `MajorsSchema`
     */
    majorsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, MajorsSchema>({
        path: `/admin/majors`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-majors
     * @name MajorsBulkUpdate
     * @request PUT:/admin/majors
     * @secure
     * @response `200` `void`
     */
    majorsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/majors`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-majors
     * @name MajorsRemoveBatch
     * @request DELETE:/admin/majors
     * @secure
     * @response `200` `void`
     */
    majorsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/majors`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-majors
     * @name MajorsUpdate
     * @request PUT:/admin/majors/{id}
     * @secure
     * @response `default` `MajorsSchema`
     */
    majorsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, MajorsSchema>({
        path: `/admin/majors/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-majors
     * @name MajorsFindOne
     * @request GET:/admin/majors/{id}
     * @secure
     * @response `200` `void`
     */
    majorsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/majors/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-majors
     * @name MajorsRemove
     * @request DELETE:/admin/majors/{id}
     * @secure
     * @response `200` `void`
     */
    majorsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/majors/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-media
     * @name MediaRemoveBatch
     * @request DELETE:/admin/media
     * @secure
     * @response `200` `void`
     */
    mediaRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/media`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-media
     * @name Media
     * @request GET:/admin/media
     * @secure
     * @response `200` `void`
     */
    media: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/media`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-media
     * @name MediaCreate
     * @request POST:/admin/media
     * @secure
     * @response `201` `void`
     */
    mediaCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/media`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-media
     * @name MediaBulkUpdate
     * @request PUT:/admin/media
     * @secure
     * @response `200` `void`
     */
    mediaBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/media`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-media
     * @name MediaUpdate
     * @request PUT:/admin/media/{id}
     * @secure
     * @response `default` `MediaSchema`
     */
    mediaUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, MediaSchema>({
        path: `/admin/media/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-media
     * @name MediaFindOne
     * @request GET:/admin/media/{id}
     * @secure
     * @response `200` `void`
     */
    mediaFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/media/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-media
     * @name MediaRemove
     * @request DELETE:/admin/media/{id}
     * @secure
     * @response `200` `void`
     */
    mediaRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/media/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-mentors
     * @name Mentorprofiles
     * @request GET:/admin/mentors
     * @secure
     * @response `200` `void`
     */
    mentorprofiles: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/mentors`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-mentors
     * @name MentorprofilesCreate
     * @request POST:/admin/mentors
     * @secure
     * @response `201` `void`
     */
    mentorprofilesCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/mentors`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-mentors
     * @name MentorprofilesBulkUpdate
     * @request PUT:/admin/mentors
     * @secure
     * @response `200` `void`
     */
    mentorprofilesBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/mentors`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-mentors
     * @name MentorprofilesRemoveBatch
     * @request DELETE:/admin/mentors
     * @secure
     * @response `200` `void`
     */
    mentorprofilesRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/mentors`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-mentors
     * @name MentorsUpdate
     * @request PUT:/admin/mentors/{id}
     * @secure
     * @response `default` `MentorProfilesSchema`
     */
    mentorsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, MentorProfilesSchema>({
        path: `/admin/mentors/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-mentors
     * @name MentorprofilesFindOne
     * @request GET:/admin/mentors/{id}
     * @secure
     * @response `200` `void`
     */
    mentorprofilesFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/mentors/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-mentors
     * @name MentorprofilesRemove
     * @request DELETE:/admin/mentors/{id}
     * @secure
     * @response `200` `void`
     */
    mentorprofilesRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/mentors/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-profiles
     * @name Profiles
     * @request GET:/admin/profiles
     * @secure
     * @response `200` `void`
     */
    profiles: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/profiles`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-profiles
     * @name ProfilesCreate
     * @request POST:/admin/profiles
     * @secure
     * @response `201` `void`
     */
    profilesCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/profiles`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-profiles
     * @name ProfilesBulkUpdate
     * @request PUT:/admin/profiles
     * @secure
     * @response `200` `void`
     */
    profilesBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/profiles`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-profiles
     * @name ProfilesRemoveBatch
     * @request DELETE:/admin/profiles
     * @secure
     * @response `200` `void`
     */
    profilesRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/profiles`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-profiles
     * @name ProfilesUpdate
     * @request PUT:/admin/profiles/{id}
     * @secure
     * @response `default` `ProfilesSchema`
     */
    profilesUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ProfilesSchema>({
        path: `/admin/profiles/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-profiles
     * @name ProfilesRemove
     * @request DELETE:/admin/profiles/{id}
     * @secure
     * @response `200` `void`
     */
    profilesRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/profiles/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-profiles
     * @name ProfilesFindOne
     * @request GET:/admin/profiles/{id}
     * @secure
     * @response `200` `void`
     */
    profilesFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/profiles/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-rankings
     * @name Rankings
     * @request GET:/admin/rankings
     * @secure
     * @response `200` `void`
     */
    rankings: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/rankings`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-rankings
     * @name RankingsCreate
     * @request POST:/admin/rankings
     * @secure
     * @response `default` `RankingsSchema`
     */
    rankingsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, RankingsSchema>({
        path: `/admin/rankings`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-rankings
     * @name RankingsBulkUpdate
     * @request PUT:/admin/rankings
     * @secure
     * @response `200` `void`
     */
    rankingsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/rankings`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-rankings
     * @name RankingsRemoveBatch
     * @request DELETE:/admin/rankings
     * @secure
     * @response `200` `void`
     */
    rankingsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/rankings`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-rankings
     * @name RankingsUpdate
     * @request PUT:/admin/rankings/{id}
     * @secure
     * @response `default` `RankingsSchema`
     */
    rankingsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, RankingsSchema>({
        path: `/admin/rankings/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-rankings
     * @name RankingsFindOne
     * @request GET:/admin/rankings/{id}
     * @secure
     * @response `200` `void`
     */
    rankingsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/rankings/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-rankings
     * @name RankingsRemove
     * @request DELETE:/admin/rankings/{id}
     * @secure
     * @response `200` `void`
     */
    rankingsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/rankings/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reports
     * @name Reports
     * @request GET:/admin/reports
     * @secure
     * @response `200` `void`
     */
    reports: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/reports`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reports
     * @name ReportsCreate
     * @request POST:/admin/reports
     * @secure
     * @response `default` `ReportsSchema`
     */
    reportsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ReportsSchema>({
        path: `/admin/reports`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reports
     * @name ReportsBulkUpdate
     * @request PUT:/admin/reports
     * @secure
     * @response `200` `void`
     */
    reportsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/reports`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reports
     * @name ReportsRemoveBatch
     * @request DELETE:/admin/reports
     * @secure
     * @response `200` `void`
     */
    reportsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/reports`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reports
     * @name ReportsUpdate
     * @request PUT:/admin/reports/{id}
     * @secure
     * @response `default` `ReportsSchema`
     */
    reportsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ReportsSchema>({
        path: `/admin/reports/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reports
     * @name ReportsFindOne
     * @request GET:/admin/reports/{id}
     * @secure
     * @response `200` `void`
     */
    reportsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/reports/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reports
     * @name ReportsRemove
     * @request DELETE:/admin/reports/{id}
     * @secure
     * @response `200` `void`
     */
    reportsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/reports/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reviews
     * @name Reviews
     * @request GET:/admin/reviews
     * @secure
     * @response `200` `void`
     */
    reviews: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/reviews`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reviews
     * @name ReviewsCreate
     * @request POST:/admin/reviews
     * @secure
     * @response `default` `ReviewsSchema`
     */
    reviewsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ReviewsSchema>({
        path: `/admin/reviews`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reviews
     * @name ReviewsBulkUpdate
     * @request PUT:/admin/reviews
     * @secure
     * @response `200` `void`
     */
    reviewsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/reviews`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reviews
     * @name ReviewsRemoveBatch
     * @request DELETE:/admin/reviews
     * @secure
     * @response `200` `void`
     */
    reviewsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/reviews`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reviews
     * @name ReviewsUpdate
     * @request PUT:/admin/reviews/{id}
     * @secure
     * @response `default` `ReviewsSchema`
     */
    reviewsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ReviewsSchema>({
        path: `/admin/reviews/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reviews
     * @name ReviewsFindOne
     * @request GET:/admin/reviews/{id}
     * @secure
     * @response `200` `void`
     */
    reviewsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/reviews/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reviews
     * @name ReviewsRemove
     * @request DELETE:/admin/reviews/{id}
     * @secure
     * @response `200` `void`
     */
    reviewsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/reviews/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reqExams
     * @name Reqexams
     * @request GET:/admin/reqExams
     * @secure
     * @response `200` `void`
     */
    reqexams: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/reqExams`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reqExams
     * @name ReqExamsCreate
     * @request POST:/admin/reqExams
     * @secure
     * @response `default` `ReqExamsSchema`
     */
    reqExamsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ReqExamsSchema>({
        path: `/admin/reqExams`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reqExams
     * @name ReqexamsBulkUpdate
     * @request PUT:/admin/reqExams
     * @secure
     * @response `200` `void`
     */
    reqexamsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/reqExams`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reqExams
     * @name ReqexamsRemoveBatch
     * @request DELETE:/admin/reqExams
     * @secure
     * @response `200` `void`
     */
    reqexamsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/reqExams`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reqExams
     * @name ReqExamsUpdate
     * @request PUT:/admin/reqExams/{id}
     * @secure
     * @response `default` `ReqExamsSchema`
     */
    reqExamsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ReqExamsSchema>({
        path: `/admin/reqExams/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reqExams
     * @name ReqexamsFindOne
     * @request GET:/admin/reqExams/{id}
     * @secure
     * @response `200` `void`
     */
    reqexamsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/reqExams/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reqExams
     * @name ReqexamsRemove
     * @request DELETE:/admin/reqExams/{id}
     * @secure
     * @response `200` `void`
     */
    reqexamsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/reqExams/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reset-pw
     * @name Resetpasswords
     * @request GET:/admin/reset/pw
     * @secure
     * @response `200` `void`
     */
    resetpasswords: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/reset/pw`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reset-pw
     * @name ResetpasswordsCreate
     * @request POST:/admin/reset/pw
     * @secure
     * @response `201` `void`
     */
    resetpasswordsCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/reset/pw`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reset-pw
     * @name ResetpasswordsBulkUpdate
     * @request PUT:/admin/reset/pw
     * @secure
     * @response `200` `void`
     */
    resetpasswordsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/reset/pw`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reset-pw
     * @name ResetpasswordsRemoveBatch
     * @request DELETE:/admin/reset/pw
     * @secure
     * @response `200` `void`
     */
    resetpasswordsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/reset/pw`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reset-pw
     * @name ResetPwUpdate
     * @request PUT:/admin/reset/pw/{id}
     * @secure
     * @response `default` `ResetPasswordsSchema`
     */
    resetPwUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ResetPasswordsSchema>({
        path: `/admin/reset/pw/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reset-pw
     * @name ResetpasswordsFindOne
     * @request GET:/admin/reset/pw/{id}
     * @secure
     * @response `200` `void`
     */
    resetpasswordsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/reset/pw/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-reset-pw
     * @name ResetpasswordsRemove
     * @request DELETE:/admin/reset/pw/{id}
     * @secure
     * @response `200` `void`
     */
    resetpasswordsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/reset/pw/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-scholarships
     * @name Scholarships
     * @request GET:/admin/scholarships
     * @secure
     * @response `200` `void`
     */
    scholarships: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/scholarships`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-scholarships
     * @name ScholarshipsCreate
     * @request POST:/admin/scholarships
     * @secure
     * @response `default` `ScholarshipsSchema`
     */
    scholarshipsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ScholarshipsSchema>({
        path: `/admin/scholarships`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-scholarships
     * @name ScholarshipsBulkUpdate
     * @request PUT:/admin/scholarships
     * @secure
     * @response `200` `void`
     */
    scholarshipsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/scholarships`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-scholarships
     * @name ScholarshipsRemoveBatch
     * @request DELETE:/admin/scholarships
     * @secure
     * @response `200` `void`
     */
    scholarshipsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/scholarships`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-scholarships
     * @name ScholarshipsUpdate
     * @request PUT:/admin/scholarships/{id}
     * @secure
     * @response `default` `ScholarshipsSchema`
     */
    scholarshipsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, ScholarshipsSchema>({
        path: `/admin/scholarships/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-scholarships
     * @name ScholarshipsFindOne
     * @request GET:/admin/scholarships/{id}
     * @secure
     * @response `200` `void`
     */
    scholarshipsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/scholarships/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-scholarships
     * @name ScholarshipsRemove
     * @request DELETE:/admin/scholarships/{id}
     * @secure
     * @response `200` `void`
     */
    scholarshipsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/scholarships/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessionCancels
     * @name Sessioncancels
     * @request GET:/admin/sessions/cancels
     * @secure
     * @response `200` `void`
     */
    sessioncancels: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/sessions/cancels`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessionCancels
     * @name SessioncancelsCreate
     * @request POST:/admin/sessions/cancels
     * @secure
     * @response `201` `void`
     */
    sessioncancelsCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/sessions/cancels`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessionCancels
     * @name SessioncancelsBulkUpdate
     * @request PUT:/admin/sessions/cancels
     * @secure
     * @response `200` `void`
     */
    sessioncancelsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/sessions/cancels`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessionCancels
     * @name SessioncancelsRemoveBatch
     * @request DELETE:/admin/sessions/cancels
     * @secure
     * @response `200` `void`
     */
    sessioncancelsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/sessions/cancels`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessionCancels
     * @name SessionCancelsUpdate
     * @request PUT:/admin/sessions/cancels/{id}
     * @secure
     * @response `default` `SessionCancelsSchema`
     */
    sessionCancelsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, SessionCancelsSchema>({
        path: `/admin/sessions/cancels/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessionCancels
     * @name SessioncancelsFindOne
     * @request GET:/admin/sessions/cancels/{id}
     * @secure
     * @response `200` `void`
     */
    sessioncancelsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/sessions/cancels/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessionCancels
     * @name SessioncancelsRemove
     * @request DELETE:/admin/sessions/cancels/{id}
     * @secure
     * @response `200` `void`
     */
    sessioncancelsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/sessions/cancels/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessions
     * @name Sessions
     * @request GET:/admin/sessions
     * @secure
     * @response `200` `void`
     */
    sessions: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/sessions`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessions
     * @name SessionsCreate
     * @request POST:/admin/sessions
     * @secure
     * @response `default` `SessionsSchema`
     */
    sessionsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, SessionsSchema>({
        path: `/admin/sessions`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessions
     * @name SessionsBulkUpdate
     * @request PUT:/admin/sessions
     * @secure
     * @response `200` `void`
     */
    sessionsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/sessions`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessions
     * @name SessionsRemoveBatch
     * @request DELETE:/admin/sessions
     * @secure
     * @response `200` `void`
     */
    sessionsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/sessions`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessions
     * @name SessionsUpdate
     * @request PUT:/admin/sessions/{id}
     * @secure
     * @response `default` `SessionsSchema`
     */
    sessionsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, SessionsSchema>({
        path: `/admin/sessions/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessions
     * @name SessionsFindOne
     * @request GET:/admin/sessions/{id}
     * @secure
     * @response `200` `void`
     */
    sessionsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/sessions/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-sessions
     * @name SessionsRemove
     * @request DELETE:/admin/sessions/{id}
     * @secure
     * @response `200` `void`
     */
    sessionsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/sessions/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-smsVerifications
     * @name Smsverify
     * @request GET:/admin/verifications/sms
     * @secure
     * @response `200` `void`
     */
    smsverify: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/verifications/sms`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-smsVerifications
     * @name SmsverifyCreate
     * @request POST:/admin/verifications/sms
     * @secure
     * @response `201` `void`
     */
    smsverifyCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/verifications/sms`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-smsVerifications
     * @name SmsverifyBulkUpdate
     * @request PUT:/admin/verifications/sms
     * @secure
     * @response `200` `void`
     */
    smsverifyBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/verifications/sms`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-smsVerifications
     * @name SmsverifyRemoveBatch
     * @request DELETE:/admin/verifications/sms
     * @secure
     * @response `200` `void`
     */
    smsverifyRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/verifications/sms`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-smsVerifications
     * @name SmsVerifsUpdate
     * @request PUT:/admin/verifications/sms/{id}
     * @secure
     * @response `default` `SMSVerificationsSchema`
     */
    smsVerifsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, SMSVerificationsSchema>({
        path: `/admin/verifications/sms/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-smsVerifications
     * @name SmsverifyFindOne
     * @request GET:/admin/verifications/sms/{id}
     * @secure
     * @response `200` `void`
     */
    smsverifyFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/verifications/sms/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-smsVerifications
     * @name SmsverifyRemove
     * @request DELETE:/admin/verifications/sms/{id}
     * @secure
     * @response `200` `void`
     */
    smsverifyRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/verifications/sms/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-socials
     * @name Socials
     * @request GET:/admin/socials
     * @secure
     * @response `200` `void`
     */
    socials: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/socials`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-socials
     * @name SocialsCreate
     * @request POST:/admin/socials
     * @secure
     * @response `201` `void`
     */
    socialsCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/socials`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-socials
     * @name SocialsBulkUpdate
     * @request PUT:/admin/socials
     * @secure
     * @response `200` `void`
     */
    socialsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/socials`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-socials
     * @name SocialsRemoveBatch
     * @request DELETE:/admin/socials
     * @secure
     * @response `200` `void`
     */
    socialsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/socials`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-socials
     * @name SocialsUpdate
     * @request PUT:/admin/socials/{id}
     * @secure
     * @response `default` `SocialsSchema`
     */
    socialsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, SocialsSchema>({
        path: `/admin/socials/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-socials
     * @name SocialsFindOne
     * @request GET:/admin/socials/{id}
     * @secure
     * @response `200` `void`
     */
    socialsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/socials/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-socials
     * @name SocialsRemove
     * @request DELETE:/admin/socials/{id}
     * @secure
     * @response `200` `void`
     */
    socialsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/socials/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tuitionFees
     * @name Tuitionfees
     * @request GET:/admin/tuitionFees
     * @secure
     * @response `200` `void`
     */
    tuitionfees: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/tuitionFees`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tuitionFees
     * @name TuitionFeesCreate
     * @request POST:/admin/tuitionFees
     * @secure
     * @response `default` `TuitionFeesSchema`
     */
    tuitionFeesCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, TuitionFeesSchema>({
        path: `/admin/tuitionFees`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tuitionFees
     * @name TuitionfeesBulkUpdate
     * @request PUT:/admin/tuitionFees
     * @secure
     * @response `200` `void`
     */
    tuitionfeesBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/tuitionFees`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tuitionFees
     * @name TuitionfeesRemoveBatch
     * @request DELETE:/admin/tuitionFees
     * @secure
     * @response `200` `void`
     */
    tuitionfeesRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/tuitionFees`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tuitionFees
     * @name TuitionFeesUpdate
     * @request PUT:/admin/tuitionFees/{id}
     * @secure
     * @response `default` `TuitionFeesSchema`
     */
    tuitionFeesUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, TuitionFeesSchema>({
        path: `/admin/tuitionFees/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tuitionFees
     * @name TuitionfeesFindOne
     * @request GET:/admin/tuitionFees/{id}
     * @secure
     * @response `200` `void`
     */
    tuitionfeesFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/tuitionFees/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tuitionFees
     * @name TuitionfeesRemove
     * @request DELETE:/admin/tuitionFees/{id}
     * @secure
     * @response `200` `void`
     */
    tuitionfeesRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/tuitionFees/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univTypes
     * @name Univtypes
     * @request GET:/admin/univs/types
     * @secure
     * @response `200` `void`
     */
    univtypes: (
      query: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
        id: string;
        /** @format date-time */
        createdAt: any;
        /** @format date-time */
        updatedAt: any;
        /** @format date-time */
        deletedAt: any;
        /** Multilingual content (display value) */
        name: string | null | TranslationDto;
        /** Multilingual content (display value) */
        notes: string | null | TranslationDto;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/univs/types`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univTypes
     * @name UnivTypesCreate
     * @request POST:/admin/univs/types
     * @secure
     * @response `default` `UniversityTypesSchema`
     */
    univTypesCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, UniversityTypesSchema>({
        path: `/admin/univs/types`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univTypes
     * @name UnivtypesBulkUpdate
     * @request PUT:/admin/univs/types
     * @secure
     * @response `200` `void`
     */
    univtypesBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/univs/types`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univTypes
     * @name UnivtypesRemoveBatch
     * @request DELETE:/admin/univs/types
     * @secure
     * @response `200` `void`
     */
    univtypesRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/univs/types`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univTypes
     * @name UnivTypesUpdate
     * @request PUT:/admin/univs/types/{id}
     * @secure
     * @response `default` `UniversityTypesSchema`
     */
    univTypesUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, UniversityTypesSchema>({
        path: `/admin/univs/types/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univTypes
     * @name UnivtypesFindOne
     * @request GET:/admin/univs/types/{id}
     * @secure
     * @response `200` `void`
     */
    univtypesFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/univs/types/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univTypes
     * @name UnivtypesRemove
     * @request DELETE:/admin/univs/types/{id}
     * @secure
     * @response `200` `void`
     */
    univtypesRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/univs/types/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-userEssays
     * @name Useressays
     * @request GET:/admin/userEssays
     * @secure
     * @response `200` `void`
     */
    useressays: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/userEssays`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-userEssays
     * @name UserEssaysCreate
     * @request POST:/admin/userEssays
     * @secure
     * @response `default` `UserEssaysSchema`
     */
    userEssaysCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, UserEssaysSchema>({
        path: `/admin/userEssays`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-userEssays
     * @name UseressaysBulkUpdate
     * @request PUT:/admin/userEssays
     * @secure
     * @response `200` `void`
     */
    useressaysBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/userEssays`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-userEssays
     * @name UseressaysRemoveBatch
     * @request DELETE:/admin/userEssays
     * @secure
     * @response `200` `void`
     */
    useressaysRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/userEssays`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-userEssays
     * @name UserEssaysUpdate
     * @request PUT:/admin/userEssays/{id}
     * @secure
     * @response `default` `UserEssaysSchema`
     */
    userEssaysUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, UserEssaysSchema>({
        path: `/admin/userEssays/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-userEssays
     * @name UseressaysFindOne
     * @request GET:/admin/userEssays/{id}
     * @secure
     * @response `200` `void`
     */
    useressaysFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/userEssays/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-userEssays
     * @name UseressaysRemove
     * @request DELETE:/admin/userEssays/{id}
     * @secure
     * @response `200` `void`
     */
    useressaysRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/userEssays/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tokens
     * @name Usertokens
     * @request GET:/admin/tokens
     * @secure
     * @response `200` `void`
     */
    usertokens: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/tokens`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tokens
     * @name UsertokensCreate
     * @request POST:/admin/tokens
     * @secure
     * @response `201` `void`
     */
    usertokensCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/tokens`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tokens
     * @name UsertokensBulkUpdate
     * @request PUT:/admin/tokens
     * @secure
     * @response `200` `void`
     */
    usertokensBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/tokens`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tokens
     * @name UsertokensRemoveBatch
     * @request DELETE:/admin/tokens
     * @secure
     * @response `200` `void`
     */
    usertokensRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/tokens`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tokens
     * @name TokensUpdate
     * @request PUT:/admin/tokens/{id}
     * @secure
     * @response `default` `UserTokensSchema`
     */
    tokensUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, UserTokensSchema>({
        path: `/admin/tokens/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tokens
     * @name UsertokensFindOne
     * @request GET:/admin/tokens/{id}
     * @secure
     * @response `200` `void`
     */
    usertokensFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/tokens/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-tokens
     * @name UsertokensRemove
     * @request DELETE:/admin/tokens/{id}
     * @secure
     * @response `200` `void`
     */
    usertokensRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/tokens/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-verifications
     * @name Verifications
     * @request GET:/admin/verifications
     * @secure
     * @response `200` `void`
     */
    verifications: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/verifications`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-verifications
     * @name VerificationsCreate
     * @request POST:/admin/verifications
     * @secure
     * @response `201` `void`
     */
    verificationsCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/verifications`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-verifications
     * @name VerificationsBulkUpdate
     * @request PUT:/admin/verifications
     * @secure
     * @response `200` `void`
     */
    verificationsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/verifications`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-verifications
     * @name VerificationsRemoveBatch
     * @request DELETE:/admin/verifications
     * @secure
     * @response `200` `void`
     */
    verificationsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/verifications`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-verifications
     * @name VerificationsUpdate
     * @request PUT:/admin/verifications/{id}
     * @secure
     * @response `default` `UsersVerificationSchema`
     */
    verificationsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, UsersVerificationSchema>({
        path: `/admin/verifications/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-verifications
     * @name VerificationsFindOne
     * @request GET:/admin/verifications/{id}
     * @secure
     * @response `200` `void`
     */
    verificationsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/verifications/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-verifications
     * @name VerificationsRemove
     * @request DELETE:/admin/verifications/{id}
     * @secure
     * @response `200` `void`
     */
    verificationsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/verifications/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name UnivsFindOne
     * @request GET:/admin/universities/{id}
     * @secure
     * @response `200` `void`
     */
    univsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/universities/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name UnivsUpdate
     * @request PUT:/admin/universities/{id}
     * @secure
     * @response `default` `UniversitiesSchema`
     */
    univsUpdate: (id: string, data: UpdateUnivsDto, params: RequestParams = {}) =>
      this.request<any, UniversitiesSchema>({
        path: `/admin/universities/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name UnivsRemove
     * @request DELETE:/admin/universities/{id}
     * @secure
     * @response `200` `void`
     */
    univsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/universities/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name UnivsRemoveDegreesFromUniversity
     * @request DELETE:/admin/universities/{universityId}/degrees
     * @secure
     * @response `200` `void`
     */
    univsRemoveDegreesFromUniversity: (
      universityId: string,
      query: {
        degreeIds: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/universities/${universityId}/degrees`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name UnivsAddDegreesToUniversity
     * @request POST:/admin/universities/{universityId}/degrees
     * @secure
     * @response `201` `void`
     */
    univsAddDegreesToUniversity: (universityId: string, data: AddDegreeToUnivDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/universities/${universityId}/degrees`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name UnivsRemoveMajorsFromUniversity
     * @request DELETE:/admin/universities/{universityId}/majors
     * @secure
     * @response `200` `void`
     */
    univsRemoveMajorsFromUniversity: (
      universityId: string,
      query: {
        majorIds: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/universities/${universityId}/majors`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name UnivsAddMajorsToUniversity
     * @request POST:/admin/universities/{universityId}/majors
     * @secure
     * @response `201` `void`
     */
    univsAddMajorsToUniversity: (universityId: string, data: AddMajorToUnivDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/universities/${universityId}/majors`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name UnivsRemoveTypesFromUniversity
     * @request DELETE:/admin/universities/{universityId}/types
     * @secure
     * @response `200` `void`
     */
    univsRemoveTypesFromUniversity: (
      universityId: string,
      query: {
        typeIds: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/universities/${universityId}/types`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name UnivsAddTypesToUniversity
     * @request POST:/admin/universities/{universityId}/types
     * @secure
     * @response `201` `void`
     */
    univsAddTypesToUniversity: (universityId: string, data: AddTypesToUnivDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/universities/${universityId}/types`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name Univs
     * @request GET:/admin/universities
     * @secure
     * @response `200` `void`
     */
    univs: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/universities`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name UnivsCreate
     * @request POST:/admin/universities
     * @secure
     * @response `default` `UniversitiesSchema`
     */
    univsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, UniversitiesSchema>({
        path: `/admin/universities`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name UnivsBulkUpdate
     * @request PUT:/admin/universities
     * @secure
     * @response `200` `void`
     */
    univsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/universities`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-univs
     * @name UnivsRemoveBatch
     * @request DELETE:/admin/universities
     * @secure
     * @response `200` `void`
     */
    univsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/universities`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-users
     * @name Users
     * @request GET:/admin/users
     * @secure
     * @response `200` `void`
     */
    users: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/users`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-users
     * @name UsersCreate
     * @request POST:/admin/users
     * @secure
     * @response `default` `UsersSchema`
     */
    usersCreate: (data: CreateUserDto, params: RequestParams = {}) =>
      this.request<any, UsersSchema>({
        path: `/admin/users`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-users
     * @name UserBatchDelete
     * @request DELETE:/admin/users
     * @secure
     * @response `200` `void`
     */
    userBatchDelete: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/users`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-users
     * @name UsersBulkUpdate
     * @request PUT:/admin/users
     * @secure
     * @response `200` `void`
     */
    usersBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/users`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-users
     * @name UsersDeleteGoogleTokens
     * @request DELETE:/admin/users/google/tokens
     * @secure
     * @response `200` `void`
     */
    usersDeleteGoogleTokens: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/users/google/tokens`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-users
     * @name UsersRemove
     * @request DELETE:/admin/users/{id}
     * @secure
     * @response `200` `void`
     */
    usersRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/users/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-users
     * @name UsersUpdate
     * @request PUT:/admin/users/{id}
     * @secure
     * @response `default` `UsersSchema`
     */
    usersUpdate: (id: string, data: UpdateUsersDto, params: RequestParams = {}) =>
      this.request<any, UsersSchema>({
        path: `/admin/users/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-users
     * @name UsersFindOne
     * @request GET:/admin/users/{id}
     * @secure
     * @response `200` `void`
     */
    usersFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/users/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-payments
     * @name Payments
     * @request GET:/admin/payments
     * @secure
     * @response `200` `void`
     */
    payments: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/payments`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-payments
     * @name PaymentsRemoveBatch
     * @request DELETE:/admin/payments
     * @secure
     * @response `200` `void`
     */
    paymentsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/payments`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-payments
     * @name PaymentsCreate
     * @request POST:/admin/payments
     * @secure
     * @response `201` `void`
     */
    paymentsCreate: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/payments`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-payments
     * @name PaymentsBulkUpdate
     * @request PUT:/admin/payments
     * @secure
     * @response `200` `void`
     */
    paymentsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/payments`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-payments
     * @name PaymentssUpdate
     * @request PUT:/admin/payments/{id}
     * @secure
     * @response `default` `PaymentsSchema`
     */
    paymentssUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, PaymentsSchema>({
        path: `/admin/payments/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-payments
     * @name PaymentsRemove
     * @request DELETE:/admin/payments/{id}
     * @secure
     * @response `200` `void`
     */
    paymentsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/payments/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-payments
     * @name PaymentsFindOne
     * @request GET:/admin/payments/{id}
     * @secure
     * @response `200` `void`
     */
    paymentsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/payments/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-paymentPlans
     * @name Paymentplans
     * @request GET:/admin/paymentPlans
     * @secure
     * @response `200` `void`
     */
    paymentplans: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/paymentPlans`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-paymentPlans
     * @name PaymentPlansCreate
     * @request POST:/admin/paymentPlans
     * @secure
     * @response `default` `PaymentPlansSchema`
     */
    paymentPlansCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, PaymentPlansSchema>({
        path: `/admin/paymentPlans`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-paymentPlans
     * @name PaymentplansRemoveBatch
     * @request DELETE:/admin/paymentPlans
     * @secure
     * @response `200` `void`
     */
    paymentplansRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/paymentPlans`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-paymentPlans
     * @name PaymentplansBulkUpdate
     * @request PUT:/admin/paymentPlans
     * @secure
     * @response `200` `void`
     */
    paymentplansBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/paymentPlans`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-paymentPlans
     * @name PaymentPlansUpdate
     * @request PUT:/admin/paymentPlans/{id}
     * @secure
     * @response `default` `PaymentPlansSchema`
     */
    paymentPlansUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, PaymentPlansSchema>({
        path: `/admin/paymentPlans/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-paymentPlans
     * @name PaymentplansRemove
     * @request DELETE:/admin/paymentPlans/{id}
     * @secure
     * @response `200` `void`
     */
    paymentplansRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/paymentPlans/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-paymentPlans
     * @name PaymentplansFindOne
     * @request GET:/admin/paymentPlans/{id}
     * @secure
     * @response `200` `void`
     */
    paymentplansFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/paymentPlans/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-bookings
     * @name Bookings
     * @request GET:/admin/bookings
     * @secure
     * @response `200` `void`
     */
    bookings: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/bookings`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-bookings
     * @name BookingsCreate
     * @request POST:/admin/bookings
     * @secure
     * @response `default` `BookingsSchema`
     */
    bookingsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, BookingsSchema>({
        path: `/admin/bookings`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-bookings
     * @name BookingsBulkUpdate
     * @request PUT:/admin/bookings
     * @secure
     * @response `200` `void`
     */
    bookingsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/bookings`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-bookings
     * @name BookingsRemoveBatch
     * @request DELETE:/admin/bookings
     * @secure
     * @response `200` `void`
     */
    bookingsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/bookings`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-bookings
     * @name BookingsUpdate
     * @request PUT:/admin/bookings/{id}
     * @secure
     * @response `default` `BookingsSchema`
     */
    bookingsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, BookingsSchema>({
        path: `/admin/bookings/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-bookings
     * @name BookingsFindOne
     * @request GET:/admin/bookings/{id}
     * @secure
     * @response `200` `void`
     */
    bookingsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/bookings/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-bookings
     * @name BookingsRemove
     * @request DELETE:/admin/bookings/{id}
     * @secure
     * @response `200` `void`
     */
    bookingsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/bookings/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-blogs
     * @name Blogs
     * @request GET:/admin/blogs
     * @secure
     * @response `200` `void`
     */
    blogs: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/blogs`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-blogs
     * @name BlogsCreate
     * @request POST:/admin/blogs
     * @secure
     * @response `default` `BlogsSchema`
     */
    blogsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, BlogsSchema>({
        path: `/admin/blogs`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-blogs
     * @name BlogsBulkUpdate
     * @request PUT:/admin/blogs
     * @secure
     * @response `200` `void`
     */
    blogsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/blogs`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-blogs
     * @name BlogsRemoveBatch
     * @request DELETE:/admin/blogs
     * @secure
     * @response `200` `void`
     */
    blogsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/blogs`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-blogs
     * @name BlogsUpdate
     * @request PUT:/admin/blogs/{id}
     * @secure
     * @response `default` `BlogsSchema`
     */
    blogsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, BlogsSchema>({
        path: `/admin/blogs/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-blogs
     * @name BlogsFindOne
     * @request GET:/admin/blogs/{id}
     * @secure
     * @response `200` `void`
     */
    blogsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/blogs/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-blogs
     * @name BlogsRemove
     * @request DELETE:/admin/blogs/{id}
     * @secure
     * @response `200` `void`
     */
    blogsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/blogs/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-discounts
     * @name Discounts
     * @request GET:/admin/discounts
     * @secure
     * @response `200` `void`
     */
    discounts: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/discounts`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-discounts
     * @name DiscountsCreate
     * @request POST:/admin/discounts
     * @secure
     * @response `default` `DiscountsSchema`
     */
    discountsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, DiscountsSchema>({
        path: `/admin/discounts`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-discounts
     * @name DiscountsBulkUpdate
     * @request PUT:/admin/discounts
     * @secure
     * @response `200` `void`
     */
    discountsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/discounts`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-discounts
     * @name DiscountsRemoveBatch
     * @request DELETE:/admin/discounts
     * @secure
     * @response `200` `void`
     */
    discountsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/discounts`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-discounts
     * @name DiscountsUpdate
     * @request PUT:/admin/discounts/{id}
     * @secure
     * @response `default` `DiscountsSchema`
     */
    discountsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, DiscountsSchema>({
        path: `/admin/discounts/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-discounts
     * @name DiscountsFindOne
     * @request GET:/admin/discounts/{id}
     * @secure
     * @response `200` `void`
     */
    discountsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/discounts/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-discounts
     * @name DiscountsRemove
     * @request DELETE:/admin/discounts/{id}
     * @secure
     * @response `200` `void`
     */
    discountsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/discounts/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-event-bookings
     * @name Eventbookings
     * @request GET:/admin/event-bookings
     * @secure
     * @response `200` `void`
     */
    eventbookings: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/event-bookings`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-event-bookings
     * @name EventBookingsCreate
     * @request POST:/admin/event-bookings
     * @secure
     * @response `default` `EventBookingsSchema`
     */
    eventBookingsCreate: (data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, EventBookingsSchema>({
        path: `/admin/event-bookings`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-event-bookings
     * @name EventbookingsBulkUpdate
     * @request PUT:/admin/event-bookings
     * @secure
     * @response `200` `void`
     */
    eventbookingsBulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/event-bookings`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-event-bookings
     * @name EventbookingsRemoveBatch
     * @request DELETE:/admin/event-bookings
     * @secure
     * @response `200` `void`
     */
    eventbookingsRemoveBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/admin/event-bookings`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-event-bookings
     * @name EventBookingsUpdate
     * @request PUT:/admin/event-bookings/{id}
     * @secure
     * @response `default` `EventBookingsSchema`
     */
    eventBookingsUpdate: (id: string, data: PartialTypeClass, params: RequestParams = {}) =>
      this.request<any, EventBookingsSchema>({
        path: `/admin/event-bookings/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-event-bookings
     * @name EventbookingsFindOne
     * @request GET:/admin/event-bookings/{id}
     * @secure
     * @response `200` `void`
     */
    eventbookingsFindOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/event-bookings/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags admin-event-bookings
     * @name EventbookingsRemove
     * @request DELETE:/admin/event-bookings/{id}
     * @secure
     * @response `200` `void`
     */
    eventbookingsRemove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/admin/event-bookings/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  sessions = {
    /**
     * No description
     *
     * @tags Sessions
     * @name GetMySessions
     * @request GET:/sessions/me
     * @secure
     * @response `200` `(SessionsSchema)[]` Success
     * @response `500` `void` Internal server error
     */
    getMySessions: (
      query?: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SessionsSchema[], void>({
        path: `/sessions/me`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sessions
     * @name CreateSession
     * @request POST:/sessions
     * @secure
     * @response `201` `void` New Session created
     * @response `500` `void` Internal server error
     */
    createSession: (data: CreateSessionDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/sessions`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sessions
     * @name SessionsList
     * @request GET:/sessions
     * @secure
     * @response `200` `(SessionsSchema)[]` Success
     * @response `500` `void` Internal server error
     */
    sessionsList: (params: RequestParams = {}) =>
      this.request<SessionsSchema[], void>({
        path: `/sessions`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sessions
     * @name BulkUpdate
     * @request PUT:/sessions
     * @secure
     * @response `200` `void`
     * @response `500` `void` Internal server error
     */
    bulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/sessions`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sessions
     * @name RemoveBatch
     * @request DELETE:/sessions
     * @secure
     * @response `200` `void`
     * @response `500` `void` Internal server error
     */
    removeBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/sessions`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sessions
     * @name CancelSession
     * @request POST:/sessions/cancel
     * @secure
     * @response `200` `void` Session cancelled
     * @response `500` `void` Internal server error
     */
    cancelSession: (data: CancelSessionDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/sessions/cancel`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sessions
     * @name BookSession
     * @request POST:/sessions/book
     * @secure
     * @response `200` `void` Session booked
     * @response `500` `void` Internal server error
     */
    bookSession: (data: BookSessionDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/sessions/book`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sessions
     * @name WithdrawFromSession
     * @request POST:/sessions/withdraw
     * @secure
     * @response `200` `void` Session withdrawn
     * @response `500` `void` Internal server error
     */
    withdrawFromSession: (data: BookSessionDto, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/sessions/withdraw`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sessions
     * @name RateSession
     * @request POST:/sessions/rate
     * @secure
     * @response `200` `(SessionsSchema)[]` Success
     * @response `500` `void` Internal server error
     */
    rateSession: (data: RateSessionDto, params: RequestParams = {}) =>
      this.request<SessionsSchema[], void>({
        path: `/sessions/rate`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sessions
     * @name FindOne
     * @request GET:/sessions/{id}
     * @secure
     * @response `200` `void`
     * @response `500` `void` Internal server error
     */
    findOne: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/sessions/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sessions
     * @name Update
     * @request PUT:/sessions/{id}
     * @secure
     * @response `200` `void`
     * @response `500` `void` Internal server error
     */
    update: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/sessions/${id}`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Sessions
     * @name Remove
     * @request DELETE:/sessions/{id}
     * @secure
     * @response `200` `void`
     * @response `500` `void` Internal server error
     */
    remove: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/sessions/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  payments = {
    /**
     * No description
     *
     * @tags payments
     * @name InitPayment
     * @request POST:/payments/init/{method}
     * @secure
     * @response `default` `CreatePaymentDtoResponse`
     */
    initPayment: (method: string, data: BaseCreatePaymentDto, params: RequestParams = {}) =>
      this.request<any, CreatePaymentDtoResponse>({
        path: `/payments/init/${method}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags payments
     * @name ValidateAndPay
     * @request POST:/payments/validate/{method}
     * @secure
     * @response `default` `DefaultResponseDto`
     */
    validateAndPay: (method: string, data: InitBookingDto, params: RequestParams = {}) =>
      this.request<any, DefaultResponseDto>({
        path: `/payments/validate/${method}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags payments
     * @name BuySubscription
     * @request POST:/payments/subscription/{method}
     * @secure
     * @response `default` `BuySubscriptionResponseDto`
     */
    buySubscription: (method: string, data: BuySubscriptionDto, params: RequestParams = {}) =>
      this.request<any, BuySubscriptionResponseDto>({
        path: `/payments/subscription/${method}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags payments
     * @name CancelPayment
     * @request POST:/payments/cancel-test/{method}
     * @secure
     * @response `201` `void`
     */
    cancelPayment: (method: string, data: CancelPaymentDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/payments/cancel-test/${method}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags payments
     * @name GetRedirectUrl
     * @request POST:/payments/redirect/{method}
     * @secure
     * @response `default` `GetRedirectUrlSingleResponseDto`
     */
    getRedirectUrl: (method: string, data: CreateInvoiceDto, params: RequestParams = {}) =>
      this.request<any, GetRedirectUrlSingleResponseDto>({
        path: `/payments/redirect/${method}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags payments
     * @name ClickCallback
     * @request POST:/payments/callback/click
     * @secure
     * @response `201` `void`
     */
    clickCallback: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/payments/callback/click`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags payments
     * @name PaymeCallback
     * @request POST:/payments/callback/payme
     * @secure
     * @response `200` `void`
     */
    paymeCallback: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/payments/callback/payme`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags payments
     * @name AtmosCallback
     * @request POST:/payments/callback/atmos
     * @secure
     * @response `200` `void`
     */
    atmosCallback: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/payments/callback/atmos`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags payments
     * @name GetPaymentPlans
     * @request GET:/payments/plans
     * @secure
     * @response `default` `(PaymentPlansSchema)[]`
     */
    getPaymentPlans: (
      query: {
        currency: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, PaymentPlansSchema[]>({
        path: `/payments/plans`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags payments
     * @name CheckPaymentStatus
     * @request POST:/payments/status/check
     * @secure
     * @response `201` `void`
     */
    checkPaymentStatus: (data: GetPaymentStatusDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/payments/status/check`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags payments
     * @name GetAllUsdRates
     * @summary Get all available USD-based exchange rates
     * @request GET:/payments/rates/usd/all
     * @secure
     * @response `200` `GetAllExchangeRatesResponseDto` Map of target currencies to their rate data.
     */
    getAllUsdRates: (params: RequestParams = {}) =>
      this.request<GetAllExchangeRatesResponseDto, any>({
        path: `/payments/rates/usd/all`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags payments
     * @name GetExchangeRate
     * @summary Get an exchange rate based on base & target
     * @request GET:/payments/rates/{base}/{target}
     * @secure
     * @response `default` `GetExchangeRateResponseDto`
     */
    getExchangeRate: (base: string, target: string, params: RequestParams = {}) =>
      this.request<any, GetExchangeRateResponseDto>({
        path: `/payments/rates/${base}/${target}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags payments
     * @name CreateInvoice
     * @request POST:/payments/invoice/create/batch/{method}
     * @secure
     * @response `201` `void`
     */
    createInvoice: (method: string, data: CreateInvoiceBatchDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/payments/invoice/create/batch/${method}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),
  };
  university = {
    /**
     * No description
     *
     * @tags University
     * @name FindAll
     * @request GET:/university
     * @secure
     * @response `200` `UniversitiesResponseDto` Success
     * @response `500` `void` Internal server error
     */
    findAll: (
      query: {
        /** Sort field */
        _sort?: string;
        /** Sort order */
        _order?: SortOrderEnum;
        /** Pagination start index */
        _start?: number;
        /** Pagination end index */
        _end?: number;
        id?: string;
        /** @format date-time */
        createdAt?: string;
        /** @format date-time */
        updatedAt?: string;
        /** @format date-time */
        deletedAt?: string;
        /** Multilingual content (display value) */
        name?: string | null | TranslationDto;
        /** Multilingual content (display value) */
        description?: string | null | TranslationDto;
        /** Multilingual content (display value) */
        summary?: string | null | TranslationDto;
        /** Multilingual content (display value) */
        notes?: string | null | TranslationDto;
        establishedIn?: string;
        sector?: UniversitySectorEnum;
        /** Ids */
        degrees?: string[] | null;
        majors?: string[] | null;
        /** continent names */
        continents?: ContinentsEnum[];
        scholarships?: ScholarshipsTypesEnum[];
        requiredCertificates?: string[] | null;
        majorType: MajorTypeEnum;
      },
      params: RequestParams = {},
    ) =>
      this.request<UniversitiesResponseDto, void>({
        path: `/university`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags University
     * @name RemoveBatch
     * @request DELETE:/university
     * @secure
     * @response `200` `void`
     * @response `500` `void` Internal server error
     */
    removeBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/university`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags University
     * @name GetFilters
     * @request GET:/university/filters
     * @secure
     * @response `200` `FiltersDto` Success
     * @response `500` `void` Internal server error
     */
    getFilters: (params: RequestParams = {}) =>
      this.request<FiltersDto, void>({
        path: `/university/filters`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags University
     * @name GetUnivsList
     * @request GET:/university/list
     * @secure
     * @response `200` `(UnivsListDto)[]` Success
     * @response `500` `void` Internal server error
     */
    getUnivsList: (params: RequestParams = {}) =>
      this.request<UnivsListDto[], void>({
        path: `/university/list`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags University
     * @name GetUnisByPrompt
     * @request GET:/university/query/ai
     * @secure
     * @response `500` `void` Internal server error
     * @response `default` `AIUnivSearchResponseDTO`
     */
    getUnisByPrompt: (
      query: {
        /** User ai query */
        query: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, void | AIUnivSearchResponseDTO>({
        path: `/university/query/ai`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags University
     * @name AddToFavorite
     * @request GET:/university/add-to-favorite
     * @secure
     * @response `200` `AddToFavoritesResDto` Success
     * @response `500` `void` Internal server error
     */
    addToFavorite: (
      query: {
        id: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AddToFavoritesResDto, void>({
        path: `/university/add-to-favorite`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags University
     * @name RemoveFromFavorite
     * @request GET:/university/remove-from-favorite
     * @secure
     * @response `200` `AddToFavoritesResDto` Success
     * @response `500` `void` Internal server error
     */
    removeFromFavorite: (
      query: {
        id: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<AddToFavoritesResDto, void>({
        path: `/university/remove-from-favorite`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags University
     * @name UniversityDetail
     * @request GET:/university/{id}
     * @secure
     * @response `200` `UniversitiesSchema` University
     * @response `404` `void` Not Found
     * @response `500` `void` Internal server error
     */
    universityDetail: (id: any, params: RequestParams = {}) =>
      this.request<UniversitiesSchema, void>({
        path: `/university/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  reviews = {
    /**
     * No description
     *
     * @tags Reviews
     * @name FindAll
     * @request GET:/reviews
     * @secure
     * @response `200` `void`
     */
    findAll: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/reviews`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Reviews
     * @name Create
     * @request POST:/reviews
     * @secure
     * @response `201` `void`
     */
    create: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/reviews`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Reviews
     * @name BulkUpdate
     * @request PUT:/reviews
     * @secure
     * @response `200` `void`
     */
    bulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/reviews`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Reviews
     * @name RemoveBatch
     * @request DELETE:/reviews
     * @secure
     * @response `200` `void`
     */
    removeBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/reviews`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Reviews
     * @name FindOne
     * @request GET:/reviews/{id}
     * @secure
     * @response `200` `void`
     */
    findOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/reviews/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Reviews
     * @name Update
     * @request PUT:/reviews/{id}
     * @secure
     * @response `200` `void`
     */
    update: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/reviews/${id}`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Reviews
     * @name Remove
     * @request DELETE:/reviews/{id}
     * @secure
     * @response `200` `void`
     */
    remove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/reviews/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  blogs = {
    /**
     * No description
     *
     * @name FindAll
     * @request GET:/blogs
     * @secure
     * @response `200` `void`
     */
    findAll: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/blogs`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @name Create
     * @request POST:/blogs
     * @secure
     * @response `201` `void`
     */
    create: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/blogs`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @name BulkUpdate
     * @request PUT:/blogs
     * @secure
     * @response `200` `void`
     */
    bulkUpdate: (
      query: {
        ids: string;
      },
      data: string[],
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/blogs`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @name RemoveBatch
     * @request DELETE:/blogs
     * @secure
     * @response `200` `void`
     */
    removeBatch: (
      query: {
        ids: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/blogs`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @name GetBlogsForHomePage
     * @request GET:/blogs/home
     * @secure
     * @response `200` `void`
     */
    getBlogsForHomePage: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/blogs/home`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @name FindOne
     * @request GET:/blogs/{id}
     * @secure
     * @response `200` `void`
     */
    findOne: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/blogs/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @name Update
     * @request PUT:/blogs/{id}
     * @secure
     * @response `200` `void`
     */
    update: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/blogs/${id}`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @name Remove
     * @request DELETE:/blogs/{id}
     * @secure
     * @response `200` `void`
     */
    remove: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/blogs/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  media = {
    /**
     * No description
     *
     * @name CreateMedia
     * @request POST:/media/create
     * @secure
     * @response `500` `void` Internal server error
     */
    createMedia: (data: CreateMediaRequestDto, params: RequestParams = {}) =>
      this.request<any, void>({
        path: `/media/create`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @name Upload
     * @request POST:/media/upload
     * @secure
     * @response `500` `void` Internal server error
     * @response `default` `(UploadMediaResponseDto)[]`
     */
    upload: (data: UploadMediaRequestDto, params: RequestParams = {}) =>
      this.request<any, void | UploadMediaResponseDto[]>({
        path: `/media/upload`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),
  };
  aiAssessment = {
    /**
     * No description
     *
     * @tags AI Assessment
     * @name GetQuestions
     * @request GET:/ai-assessment/questions
     * @secure
     * @response `200` `void`
     */
    getQuestions: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/ai-assessment/questions`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags AI Assessment
     * @name StartAssessment
     * @request POST:/ai-assessment/start
     * @secure
     * @response `201` `void`
     */
    startAssessment: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/ai-assessment/start`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags AI Assessment
     * @name SubmitAssessment
     * @request POST:/ai-assessment/submit
     * @secure
     * @response `201` `void`
     */
    submitAssessment: (data: SubmitAssessmentDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/ai-assessment/submit`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags AI Assessment
     * @name GetAssessmentResult
     * @request GET:/ai-assessment/result/{sessionId}
     * @secure
     * @response `200` `void`
     */
    getAssessmentResult: (sessionId: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/ai-assessment/result/${sessionId}`,
        method: "GET",
        secure: true,
        ...params,
      }),
  };
}
