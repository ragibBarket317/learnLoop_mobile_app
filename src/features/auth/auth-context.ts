import { createContext } from "react";

import type { User } from "@/features/user/types";
import type { LoginInput, SignupInput } from "./types";

/** "loading" while the app checks for a saved session at start-up. */
export type AuthStatus = "loading" | "signed_in" | "signed_out";

export type AuthContextValue = {
  status: AuthStatus;
  user: User | null;
  login: (input: LoginInput) => Promise<void>;
  signup: (input: SignupInput) => Promise<void>;
  logout: () => Promise<void>;
  /** Call after a change to the user (name, daily goal...) to show the new values. */
  setUser: (user: User) => void;
  /** Loads the user again, e.g. after a lesson changed their XP and streak. */
  refreshUser: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
