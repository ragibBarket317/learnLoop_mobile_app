import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

// On phones SecureStore keeps the tokens encrypted (Keychain on iOS, Keystore on Android).
// SecureStore doesn't exist in a browser, so the web version uses localStorage instead.
const ACCESS_TOKEN_KEY = "ll_access";
const REFRESH_TOKEN_KEY = "ll_refresh";

const isWeb = Platform.OS === "web";

export type Tokens = {
  accessToken: string;
  refreshToken: string;
};

async function setItem(key: string, value: string) {
  if (isWeb) {
    localStorage.setItem(key, value);
    return;
  }
  await SecureStore.setItemAsync(key, value);
}

async function getItem(key: string) {
  if (isWeb) return localStorage.getItem(key);
  return SecureStore.getItemAsync(key);
}

async function deleteItem(key: string) {
  if (isWeb) {
    localStorage.removeItem(key);
    return;
  }
  await SecureStore.deleteItemAsync(key);
}

export async function saveTokens(tokens: Tokens) {
  await setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
  await setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
}

export async function saveAccessToken(accessToken: string) {
  await setItem(ACCESS_TOKEN_KEY, accessToken);
}

export function getAccessToken() {
  return getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken() {
  return getItem(REFRESH_TOKEN_KEY);
}

export async function clearTokens() {
  await deleteItem(ACCESS_TOKEN_KEY);
  await deleteItem(REFRESH_TOKEN_KEY);
}
