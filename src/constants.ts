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

export type ResourceKey = keyof typeof ResourceNames;
export type ResourceValue = (typeof ResourceNames)[keyof typeof ResourceNames];

export const ResourceNames = {
  users: "users",
  contacts: "contacts",
  mentorprofiles: "mentors",
  profiles: "profiles",
  resetpasswords: "reset-pw",
  smsverify: "sms-verify",
  socials: "social",
  usertokens: "tokens",
  verifications: "verifications",

  universities: "universities",
  accRates: "acceptance-rates",
  appFees: "application-fees",
  deadlines: "deadlines",
  certifications: "certifications",
  degrees: "degrees",
  majors: "majors",
  rankings: "rankings",
  reqexams: "required-exams",
  scholarships: "scholarships",
  tuitionfees: "tuition-fees",
  univtypes: "types",

  sessions: "sessions",
  sessioncancels: "session-cancels",

  events: "events",
  addFormResponse: "extra-form-responses",
  additionalform: "extra-form",
  applications: "applications",
  calendars: "calendars",
  essays: "essays",
  forms: "forms",
  useressays: "user-essays",

  currencies: "currencies",
  links: "links",
  locations: "locations",
  media: "media",
  reports: "reports",
  reviews: "reviews",
} as const;

export const UserGroupResources = [
  { path: ResourceNames.users, label: "Users", icon: AccountCircleIcon },
  {
    path: ResourceNames.contacts,
    label: "Contacts",
    icon: PermContactCalendarIcon,
  },
  { path: ResourceNames.profiles, label: "Profiles", icon: PersonIcon },
  { path: ResourceNames.mentorprofiles, label: "Mentors", icon: SchoolIcon },
  {
    path: ResourceNames.socials,
    label: "Social Contacts",
    icon: AlternateEmailIcon,
  },
  { path: ResourceNames.resetpasswords, label: "Reset PW", icon: LockOpenIcon },
  {
    path: ResourceNames.verifications,
    label: "Verifications",
    icon: GppGoodIcon,
  },
  {
    path: ResourceNames.smsverify,
    label: "SMS Verification",
    icon: MailLockIcon,
  },
  { path: ResourceNames.usertokens, label: "Tokens", icon: HttpsIcon },
];

export const UnivGroupResources = [
  { path: ResourceNames.universities, label: "Universities", icon: SchoolIcon },
  {
    path: ResourceNames.accRates,
    label: "Acceptance Rates",
    icon: PercentIcon,
  },
  {
    path: ResourceNames.appFees,
    label: "Application Fees",
    icon: PriceChangeIcon,
  },
  { path: ResourceNames.deadlines, label: "Deadlines", icon: AccessTimeIcon },
  {
    path: ResourceNames.certifications,
    label: "Certifications",
    icon: WorkspacePremiumIcon,
  },
  { path: ResourceNames.degrees, label: "Degrees", icon: AssuredWorkloadIcon },
  { path: ResourceNames.majors, label: "Majors", icon: SchemaIcon },
  { path: ResourceNames.rankings, label: "Rankings", icon: LowPriorityIcon },
  { path: ResourceNames.reqexams, label: "Exams", icon: ReceiptLongIcon },
  {
    path: ResourceNames.scholarships,
    label: "Scholarships",
    icon: EmojiEventsIcon,
  },
  { path: ResourceNames.tuitionfees, label: "Tuition", icon: AttachMoneyIcon },
  { path: ResourceNames.univtypes, label: "Types", icon: LabelIcon },
];

// Events
export const EventsGroupResources = [
  { path: ResourceNames.events, label: "Events", icon: LocalActivityIcon },
  {
    path: ResourceNames.addFormResponse,
    label: "Additional Form Responses",
    icon: NoteIcon,
  },
  {
    path: ResourceNames.additionalform,
    label: "Additional Forms",
    icon: PostAddIcon,
  },
  {
    path: ResourceNames.applications,
    label: "Applications",
    icon: StickyNote2Icon,
  },
  { path: ResourceNames.essays, label: "Essays", icon: HistoryEduIcon },
  { path: ResourceNames.forms, label: "Forms", icon: FeedIcon },
  {
    path: ResourceNames.useressays,
    label: "User Essays",
    icon: HistoryEduIcon,
  },
];

// Misc
export const MiscGroupResources = [
  {
    path: ResourceNames.currencies,
    label: "Currencies",
    icon: AttachMoneyIcon,
  },
  { path: ResourceNames.links, label: "Links", icon: InsertLinkIcon },
  { path: ResourceNames.locations, label: "Locations", icon: LocationOnIcon },
  { path: ResourceNames.media, label: "Media", icon: ImageIcon },
  { path: ResourceNames.reports, label: "Reports", icon: BlockIcon },
  { path: ResourceNames.reviews, label: "Reviews", icon: ThreePIcon },
];

// Sessions
export const SessionGroupResources = [
  { path: ResourceNames.sessions, label: "Sessions", icon: GroupsIcon },
  { path: ResourceNames.calendars, label: "Calendars", icon: TodayIcon },
  {
    path: ResourceNames.sessioncancels,
    label: "Cancel Reasons",
    icon: LabelIcon,
  },
];

export const ResourceGroups = [
  { label: "Users", resources: UserGroupResources },
  { label: "Universities", resources: UnivGroupResources },
  { label: "Sessions", resources: SessionGroupResources },
  { label: "Events", resources: EventsGroupResources },
  { label: "Misc", resources: MiscGroupResources },
];
