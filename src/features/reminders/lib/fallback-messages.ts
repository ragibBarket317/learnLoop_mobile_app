import type { ModuleReminderContext, ReminderMessage } from "../types";

// Used when Groq can't be reached (no internet, no key, rate limit, bad JSON), so no reminder is ever empty.

type GoalTemplate = (goal: string) => ReminderMessage;

const goalTemplates: GoalTemplate[] = [
  (goal) => ({ title: "সকাল হলো, স্বপ্ন ডাকছে ☀️", body: `মনে আছে তো? ${goal}। আজকের লেসনটা সেরে ফেলো, বাকিটা পরে ভাবা যাবে।` }),
  (goal) => ({ title: "চা হাতে, লক্ষ্য মাথায় ☕", body: `${goal} — এটা নিজে নিজে হবে না ভাই। আজ একটা লেসন দিয়ে শুরু করো।` }),
  (goal) => ({ title: "আজকের মিশন রেডি 🎯", body: `${goal}। এক লেসন আজ, এক লেসন কাল, তারপর একদিন সব শেষ!` }),
  (goal) => ({ title: "অলসতা বনাম তুমি 🥊", body: `আজকের ম্যাচে তোমাকে জিততেই হবে। কারণ: ${goal}।` }),
  (goal) => ({ title: "ফোন স্ক্রল পরে, আগে লেসন", body: `রিল দেখে কেউ ${goal} পর্যন্ত পৌঁছায়নি। চলো, আজকেরটা করি।` }),
  (goal) => ({ title: "ভবিষ্যৎ তুমি থ্যাংকস দিচ্ছে 🙏", body: `${goal} — আজ একটু পড়লে কালকের তুমি অনেক খুশি হবে।` }),
  (goal) => ({ title: "নতুন দিন, নতুন XP ✨", body: `লক্ষ্য একটাই: ${goal}। আজকের লেসনটা ধরো, XP টা তোমার।` }),
  (goal) => ({ title: "অজুহাত আজ ছুটিতে 🏖️", body: `আজ কোনো অজুহাত চলবে না। ${goal} — শুরুটা এখনই।` }),
  (goal) => ({ title: "স্ট্রিক বাঁচাও অভিযান 🔥", body: `${goal}। আজকে মিস করলে স্ট্রিক কাঁদবে, তুমিও কাঁদবে।` }),
  (goal) => ({ title: "ঘুম ভেঙেছে? লক্ষ্য না 😏", body: `তোমার লক্ষ্য এখনো জেগে আছে: ${goal}। আজকের কাজটা করে ফেলো।` }),
];

// Three levels: the first sleep reminder is gentle, the last one is the most insistent.
const sleepMessagesByLevel: ReminderMessage[][] = [
  [
    { title: "ঘুমের সময় হয়ে আসছে 🌙", body: "ঘুমের মধ্যেই মাথা আজকের পড়াগুলো গুছিয়ে রাখে। এখন শুয়ে পড়লে আজকের পড়া পাকা।" },
    { title: "স্ক্রিন কমাও, চোখ বাঁচাও 📵", body: "রাতে স্ক্রিনের আলো ঘুম তাড়ায়। ফোনটা রেখে দাও, কাল তুমিই ফ্রেশ থাকবে।" },
    { title: "আজকের মতো যথেষ্ট হয়েছে 😌", body: "সকালে লক্ষ্যের পেছনে দৌড়াতে শক্তি লাগবে। সেই শক্তি আসে ঘুম থেকে।" },
    { title: "চার্জ দাও নিজেকে 🔋", body: "ফোনের মতো তোমারও চার্জ লাগে। ঘুম ছাড়া কাল ব্যাটারি লো দেখাবে।" },
  ],
  [
    { title: "এখনো জেগে? 👀", body: "দেরিতে ঘুমালে কালকের লেসন মাথায় ঢুকবে না। ঘুমিয়ে পড়ো, ব্রেন রিসেট হোক।" },
    { title: "রিল শেষ হবে না, রাত হবে 🌚", body: "রিলের শেষ নেই, কিন্তু তোমার ঘুমের সময় আছে। ফোন নামাও, চোখ বন্ধ করো।" },
    { title: "ব্রেন বলছে: আর না প্লিজ 🧠", body: "ঘুমের সময় ব্রেন দিনের সব শেখা জমা করে। জেগে থাকলে সেই জমা বন্ধ।" },
    { title: "কালকের তুমি রাগ করবে 😤", body: "সকালে লক্ষ্য ডাকবে। ঘুম না হলে তখন শুধু হাই উঠবে।" },
  ],
  [
    { title: "শেষ ওয়ার্নিং! ফোন রাখো 🚨", body: "এখন না ঘুমালে কাল সকালটা জম্বির মতো কাটবে। এক্ষুনি লাইট অফ!" },
    { title: "এটা অর্ডার, অনুরোধ না 😠", body: "ঘুম কম হলে মনোযোগ কমে, শেখাও কমে। ফোন বালিশের নিচে না, টেবিলে রাখো।" },
    { title: "রাত ১১টা! ঘুম না হলে খেলা শেষ ⏰", body: "স্ট্রিক বাঁচাতে কাল ফ্রেশ মাথা লাগবে। আর এক মিনিটও না, ঘুমাও।" },
    { title: "তোমার বালিশ কাঁদছে 😭", body: "সারাদিন অপেক্ষা করেছে বেচারা। ঘুমিয়ে পড়ো, কাল নতুন করে শুরু।" },
  ],
];

const moduleTemplates = [
  (info: ModuleReminderContext) => ({ title: "মডিউল এখনো বাকি 📚", body: `${info.moduleTitle} — আর ${info.lessonsLeft}টা লেসন। আজ একটা কমাও তো!` }),
  (info: ModuleReminderContext) => ({ title: "মডিউলটা তোমার অপেক্ষায় ⏳", body: `${info.courseTitle} এর ${info.moduleTitle} বলছে: আমাকে ভুলে গেলে নাকি?` }),
  (info: ModuleReminderContext) => ({ title: "আর অল্প একটু! 🏁", body: `${info.moduleTitle} শেষ করতে ${info.lessonsLeft}টা লেসন বাকি। ফিনিশ লাইন দেখা যাচ্ছে।` }),
  (info: ModuleReminderContext) => ({ title: "মডিউল ডেডলাইন টিক টিক ⏰", body: `${info.moduleTitle} এর জন্য আজ একটা লেসন করো, ডেডলাইন ভয় পাবে।` }),
];

export function getFallbackGoalMessage(goal: string, dayIndex: number): ReminderMessage {
  return goalTemplates[dayIndex % goalTemplates.length](goal);
}

/** level 0 is the first (gentlest) sleep reminder of the night. */
export function getFallbackSleepMessage(level: number, dayIndex: number): ReminderMessage {
  const levelIndex = Math.min(level, sleepMessagesByLevel.length - 1);
  const messages = sleepMessagesByLevel[levelIndex];
  return messages[dayIndex % messages.length];
}

export function getFallbackModuleMessage(info: ModuleReminderContext | null, dayIndex: number): ReminderMessage {
  if (!info) {
    return { title: "নতুন কোর্স ধরবে নাকি? 📚", body: "এখন কোনো মডিউল চলছে না। একটা কোর্স যোগ করো, শেখা থামিয়ো না।" };
  }
  return moduleTemplates[dayIndex % moduleTemplates.length](info);
}
