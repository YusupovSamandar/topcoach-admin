import {
  ContactEdit,
  ContactList,
  ContactShow,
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
import { ResourceValue } from "../constants";
import { SmsVerifyEdit } from "./users/verifications/sms/edit";
import { SmsVerifyList } from "./users/verifications/sms/list";
import { SmsVerifyShow } from "./users/verifications/sms/show";

export const getPages = (resource: ResourceValue) => {
  switch (resource) {
    case "users":
      return { list: UserList, show: UserShow, edit: UserEdit };
    case "contacts":
      return { list: ContactList, show: ContactShow, edit: ContactEdit };
    case "mentors":
      return { list: MentorList, show: MentorShow, edit: MentorEdit };
    case "profiles":
      return { list: ProfileList, show: ProfileShow, edit: ProfileEdit };
    case "reset-pw":
      return { list: ResetPwList, show: ResetPwShow, edit: ResetPwEdit };
    case "social":
      return { list: SocialList, show: SocialShow, edit: SocialEdit };
    case "tokens":
      return { list: TokenList, show: TokenShow, edit: TokenEdit };
    case "sms-verify":
      return { list: SmsVerifyList, show: SmsVerifyShow, edit: SmsVerifyEdit };
    case "verifications":
      return {
        list: VerificationList,
        show: VerificationShow,
        edit: VerificationEdit,
      };
    default:
      return { list: null, show: null, edit: null };
  }
};
