import { API_URL } from "@/config/env";
import { clearTokens, getAccessToken, getRefreshToken, saveAccessToken } from "./token-storage";

const NETWORK_ERROR_MESSAGE = "সার্ভারের সাথে কথা বলা যাচ্ছে না 📡 ইন্টারনেট চেক করে আবার চেষ্টা করো।";
const UNKNOWN_ERROR_MESSAGE = "কিছু একটা গড়বড় হয়ে গেল 😵 আবার চেষ্টা করো।";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  /** Login and signup don't have a token yet. */
  skipAuth?: boolean;
};

// The auth provider sets this, so the app can go back to the login screen when the session ends.
let onSessionExpired: () => void = () => {};

export function setSessionExpiredHandler(handler: () => void) {
  onSessionExpired = handler;
}

async function sendRequest(path: string, options: RequestOptions) {
  // "X-Client: mobile" makes the server send tokens in the body instead of cookies.
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-Client": "mobile",
  };

  if (!options.skipAuth) {
    const accessToken = await getAccessToken();
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  }

  try {
    return await fetch(`${API_URL}${path}`, {
      method: options.method ?? "GET",
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });
  } catch {
    throw new ApiError(NETWORK_ERROR_MESSAGE, 0);
  }
}

/** Gets a new access token with the refresh token. Returns false when the user must log in again. */
async function refreshAccessToken() {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) return false;

  const response = await sendRequest("/api/v1/auth/refresh", {
    method: "POST",
    body: { refreshToken },
    skipAuth: true,
  });
  if (!response.ok) return false;

  const data = (await response.json()) as { accessToken: string };
  await saveAccessToken(data.accessToken);
  return true;
}

async function readErrorMessage(response: Response) {
  try {
    const data = (await response.json()) as { error?: string };
    return data.error ?? UNKNOWN_ERROR_MESSAGE;
  } catch {
    return UNKNOWN_ERROR_MESSAGE;
  }
}

/**
 * Calls the LearnLoop API and returns the JSON body.
 * The access token lasts 15 minutes: on a 401 it is refreshed once and the request is sent again.
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  let response = await sendRequest(path, options);

  if (response.status === 401 && !options.skipAuth) {
    const refreshed = await refreshAccessToken();

    if (refreshed) {
      response = await sendRequest(path, options);
    } else {
      await clearTokens();
      onSessionExpired();
    }
  }

  if (!response.ok) {
    throw new ApiError(await readErrorMessage(response), response.status);
  }

  return (await response.json()) as T;
}

export function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  return UNKNOWN_ERROR_MESSAGE;
}
