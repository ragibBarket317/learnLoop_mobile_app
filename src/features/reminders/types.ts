export type ReminderKind = "goal" | "module" | "sleep";

export type ReminderKindSettings = {
  enabled: boolean;
  /** "HH:mm" in the phone's local time. Sleep has three, the others one. */
  times: string[];
  /** Android full-screen alarm instead of a normal heads-up notification. */
  fullScreen: boolean;
};

export type ReminderSettings = {
  enabled: boolean;
  kinds: Record<ReminderKind, ReminderKindSettings>;
  groqModel: string;
};

export type ReminderMessage = {
  title: string;
  body: string;
};

export type DayMessages = {
  /** "YYYY-MM-DD" */
  date: string;
  goal: ReminderMessage;
  module: ReminderMessage;
  sleep: ReminderMessage[];
};

export type MessageBatch = {
  /** The day the batch was written, "YYYY-MM-DD". */
  generatedOn: string;
  /** Changes when the goal or the current module changes, so the batch is rewritten. */
  contextKey: string;
  source: "groq" | "fallback";
  /** Why Groq failed, shown on the debug screen. */
  error?: string;
  days: DayMessages[];
};

/** The module the user is working on, for the "module baki" reminder. */
export type ModuleReminderContext = {
  courseTitle: string;
  moduleTitle: string;
  lessonsLeft: number;
  /** Days until the module's target date; null when it has none. */
  daysLeft: number | null;
};

/** What Groq is told about the user, read from the LearnLoop API. */
export type ReminderContext = {
  name: string;
  dailyGoal: number;
  motivation: string;
  planGoals: string[];
  currentStreak: number;
  lessonsToday: number;
  currentModule: ModuleReminderContext | null;
};

export type ScheduledReminder = {
  id: string;
  timestamp: number;
  title: string;
  body: string;
};
