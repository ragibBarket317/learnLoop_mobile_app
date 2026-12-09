import type { User } from "@/features/user/types";

export type LoginInput = {
  email: string;
  password: string;
};

export type SignupInput = {
  name: string;
  email: string;
  password: string;
  timezone: string;
};

/** With `X-Client: mobile` the server sends the tokens in the body. */
export type AuthResponse = {
  user: User;
  accessToken: string;
  refreshToken: string;
};
