import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import InsertLinkIcon from "@mui/icons-material/InsertLink";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ImageIcon from "@mui/icons-material/Image";
import ThreePIcon from "@mui/icons-material/ThreeP";
import NoteIcon from "@mui/icons-material/Note";
import TodayIcon from "@mui/icons-material/Today";
import FeedIcon from "@mui/icons-material/Feed";
import LabelIcon from "@mui/icons-material/Label";
import PersonIcon from "@mui/icons-material/Person";
import PermContactCalendarIcon from "@mui/icons-material/PermContactCalendar";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SchoolIcon from "@mui/icons-material/School";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import GppGoodIcon from "@mui/icons-material/GppGood";
import MailLockIcon from "@mui/icons-material/MailLock";
import HttpsIcon from "@mui/icons-material/Https";
import PercentIcon from "@mui/icons-material/Percent";
import PriceChangeIcon from "@mui/icons-material/PriceChange";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import LowPriorityIcon from "@mui/icons-material/LowPriority";
import LocalActivityIcon from "@mui/icons-material/LocalActivity";
import AssuredWorkloadIcon from "@mui/icons-material/AssuredWorkload";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import SchemaIcon from "@mui/icons-material/Schema";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import StickyNote2Icon from "@mui/icons-material/StickyNote2";
import HistoryEduIcon from "@mui/icons-material/HistoryEdu";
import PostAddIcon from "@mui/icons-material/PostAdd";
import GroupsIcon from "@mui/icons-material/Groups";
import BlockIcon from "@mui/icons-material/Block";
import { TABLE_NAMES } from "./api/Api";

export type ResourceKey = keyof typeof TABLE_NAMES;
export type ResourceValue = (typeof TABLE_NAMES)[keyof typeof TABLE_NAMES];

export const localesList = ["en", "ru", "uz", "kk"];

export const UserGroupResources = [
  { path: TABLE_NAMES.Users, label: "Users", icon: AccountCircleIcon },
  {
    path: TABLE_NAMES.Contacts,
    label: "Contacts",
    icon: PermContactCalendarIcon,
  },
  { path: TABLE_NAMES.Profiles, label: "Profiles", icon: PersonIcon },
  { path: TABLE_NAMES.MentorProfiles, label: "Mentors", icon: SchoolIcon },
  {
    path: TABLE_NAMES.Socials,
    label: "Social Contacts",
    icon: AlternateEmailIcon,
  },
  { path: TABLE_NAMES.ResetPasswords, label: "Reset PW", icon: LockOpenIcon },
  {
    path: TABLE_NAMES.UserVerifications,
    label: "Verifications",
    icon: GppGoodIcon,
  },
  {
    path: TABLE_NAMES.SmsVerifications,
    label: "SMS Verification",
    icon: MailLockIcon,
  },
  { path: TABLE_NAMES.UserTokens, label: "Tokens", icon: HttpsIcon },
];

export const UnivGroupResources = [
  { path: TABLE_NAMES.Universities, label: "Universities", icon: SchoolIcon },
  {
    path: TABLE_NAMES.AcceptanceRates,
    label: "Acceptance Rates",
    icon: PercentIcon,
  },
  {
    path: TABLE_NAMES.ApplicationFees,
    label: "Application Fees",
    icon: PriceChangeIcon,
  },
  { path: TABLE_NAMES.Deadlines, label: "Deadlines", icon: AccessTimeIcon },
  {
    path: TABLE_NAMES.Certifications,
    label: "Certifications",
    icon: WorkspacePremiumIcon,
  },
  { path: TABLE_NAMES.Degrees, label: "Degrees", icon: AssuredWorkloadIcon },
  { path: TABLE_NAMES.Majors, label: "Majors", icon: SchemaIcon },
  { path: TABLE_NAMES.Rankings, label: "Rankings", icon: LowPriorityIcon },
  { path: TABLE_NAMES.RequiredExams, label: "Exams", icon: ReceiptLongIcon },
  {
    path: TABLE_NAMES.Scholarships,
    label: "Scholarships",
    icon: EmojiEventsIcon,
  },
  { path: TABLE_NAMES.TuitionFees, label: "Tuition", icon: AttachMoneyIcon },
  { path: TABLE_NAMES.UniversityTypes, label: "Types", icon: LabelIcon },
];

// Events
export const EventsGroupResources = [
  { path: TABLE_NAMES.Events, label: "Events", icon: LocalActivityIcon },
  {
    path: TABLE_NAMES.AdditionalEventFormsResponses,
    label: "Form Responses",
    icon: NoteIcon,
  },
  {
    path: TABLE_NAMES.AdditionalEventForms,
    label: "Additional Forms",
    icon: PostAddIcon,
  },
  {
    path: TABLE_NAMES.Applications,
    label: "Applications",
    icon: StickyNote2Icon,
  },
  { path: TABLE_NAMES.Essays, label: "Essays", icon: HistoryEduIcon },
  { path: TABLE_NAMES.EventForms, label: "Forms", icon: FeedIcon },
  {
    path: TABLE_NAMES.UserEssays,
    label: "User Essays",
    icon: HistoryEduIcon,
  },
];

// Misc
export const MiscGroupResources = [
  {
    path: TABLE_NAMES.Currencies,
    label: "Currencies",
    icon: AttachMoneyIcon,
  },
  { path: TABLE_NAMES.Links, label: "Links", icon: InsertLinkIcon },
  { path: TABLE_NAMES.Locations, label: "Locations", icon: LocationOnIcon },
  { path: TABLE_NAMES.Media, label: "Media", icon: ImageIcon },
  { path: TABLE_NAMES.Reports, label: "Reports", icon: BlockIcon },
  { path: TABLE_NAMES.Reviews, label: "Reviews", icon: ThreePIcon },
  { path: TABLE_NAMES.Blogs, label: "Blogs", icon: ThreePIcon },
];

// Payments
export const PaymentGroupResources = [
  {
    path: TABLE_NAMES.Payments,
    label: "Payments",
    icon: AttachMoneyIcon,
  },
  {
    path: TABLE_NAMES.PaymentPlans,
    label: "Payment Plans",
    icon: AttachMoneyIcon,
  },
  {
    path: TABLE_NAMES.Bookings,
    label: "Bookings",
    icon: AttachMoneyIcon,
  },
  {
    path: TABLE_NAMES.EventBookings,
    label: "Event Bookings",
    icon: AttachMoneyIcon,
  },
  {
    path: TABLE_NAMES.Discounts,
    label: "Discounts",
    icon: AttachMoneyIcon,
  },
];

// Sessions
export const SessionGroupResources = [
  { path: TABLE_NAMES.Sessions, label: "Sessions", icon: GroupsIcon },
  { path: TABLE_NAMES.Calendars, label: "Calendars", icon: TodayIcon },
  {
    path: TABLE_NAMES.SessionCancels,
    label: "Cancel Reasons",
    icon: LabelIcon,
  },
];

export const ResourceGroups = [
  { label: "Users", resources: UserGroupResources },
  { label: "Universities", resources: UnivGroupResources },
  { label: "Sessions", resources: SessionGroupResources },
  { label: "Events", resources: EventsGroupResources },
  { label: "Payments", resources: PaymentGroupResources },
  { label: "Misc", resources: MiscGroupResources },
];
