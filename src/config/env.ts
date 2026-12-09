// The live LearnLoop web app on Vercel. Its /api/v1 routes are the mobile app's backend.
const LIVE_API_URL = "https://learn-loop-omega.vercel.app";

// Set EXPO_PUBLIC_API_URL in .env only to point the app somewhere else,
// for example the web app running on your computer (http://192.168.0.105:3000).
const apiUrlFromEnv = process.env.EXPO_PUBLIC_API_URL;

/** The LearnLoop web app URL, without a trailing slash. */
export const API_URL = (apiUrlFromEnv || LIVE_API_URL).replace(/\/$/, "");
