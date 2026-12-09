// The same values as the web app's features/settings/constants.ts, schemas.ts
// and lib/teaching-style-example.ts. Keep them in sync.

export const TIMEZONES = [
  { value: "Asia/Dhaka", label: "Dhaka (GMT+6)" },
  { value: "Asia/Kolkata", label: "Kolkata (GMT+5:30)" },
  { value: "Asia/Dubai", label: "Dubai (GMT+4)" },
  { value: "Europe/London", label: "London (GMT+0)" },
  { value: "America/New_York", label: "New York (GMT-5)" },
];

export const DAILY_GOAL_OPTIONS = [1, 2, 3, 4, 5];

export const MOTIVATION_MAX_LENGTH = 160;
export const TEACHING_STYLE_MAX_LENGTH = 2000;
export const DEFAULT_EMAIL_FROM = "LearnLoop <onboarding@resend.dev>";
// A new password needs at least this many characters (same rule as the server).
export const PASSWORD_MIN_LENGTH = 8;

export const TEACHING_STYLE_EXAMPLE = `- বাংলায় পড়াও, তবে টেকনিক্যাল শব্দগুলো ইংরেজিতেই রাখো।
- আগে ২-৩ লাইনে বলো লেসনটা কেন দরকার, বাস্তব কাজে কোথায় লাগে।
- ছোট ছোট ধাপে ভাগ করো। এক ধাপ শেষে আমি বুঝেছি কিনা জিজ্ঞেস করো, তারপর পরেরটায় যাও।
- প্রতিটা ধারণার সাথে একটা ছোট কোড উদাহরণ দাও।
- শেষে ৩টা প্রশ্নের ছোট কুইজ নাও। ভুল করলে সোজা উত্তর না দিয়ে হিন্ট দাও।
- লম্বা লেকচার না, আলাপের মতো করে পড়াও।`;
