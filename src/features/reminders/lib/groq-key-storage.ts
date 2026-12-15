import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const GROQ_KEY = "reminders.groqApiKey";

// The key from .env is bundled into the app, so anyone with the APK could read it.
// That is acceptable only because this is a personal app that is never published.
const groqKeyFromEnv = process.env.EXPO_PUBLIC_GROQ_API_KEY ?? "";

/** The key saved in Settings wins; otherwise the one from .env. Empty when there is neither. */
export async function getGroqApiKey() {
  const savedKey = await getSavedGroqApiKey();
  return savedKey || groqKeyFromEnv;
}

export async function getSavedGroqApiKey() {
  // Secure store does not exist in the web build, and reminders only run on Android anyway.
  if (Platform.OS === "web") return "";
  return (await SecureStore.getItemAsync(GROQ_KEY)) ?? "";
}

export async function saveGroqApiKey(apiKey: string) {
  if (apiKey) {
    await SecureStore.setItemAsync(GROQ_KEY, apiKey);
  } else {
    await SecureStore.deleteItemAsync(GROQ_KEY);
  }
}

export function hasGroqKeyInEnv() {
  return groqKeyFromEnv.length > 0;
}

/** "gsk_…a1b2": enough to recognise the key without showing it. */
export function getKeyHint(apiKey: string) {
  if (apiKey.length < 8) return "";
  return `${apiKey.slice(0, 4)}…${apiKey.slice(-4)}`;
}
