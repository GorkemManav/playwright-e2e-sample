import { DEMO_PASSWORD, DEMO_USERS } from '../../config/env';

export interface RejectedLoginCase {
  title: string;
  username: string;
  password: string;
  message: string | RegExp;
}

export const rejectedLogins: RejectedLoginCase[] = [
  {
    title: 'a locked-out user is refused with its own message',
    username: DEMO_USERS.lockedOut,
    password: DEMO_PASSWORD,
    message: 'this user has been locked out',
  },
  {
    title: 'a wrong password is refused without saying which field was wrong',
    username: DEMO_USERS.standard,
    password: 'not-the-password',
    message: 'do not match any user',
  },
  {
    title: 'an empty username is reported first',
    username: '',
    password: DEMO_PASSWORD,
    message: 'Username is required',
  },
  {
    title: 'an empty password is reported once the username is present',
    username: DEMO_USERS.standard,
    password: '',
    message: 'Password is required',
  },
];
