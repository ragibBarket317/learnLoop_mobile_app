import type { ReminderContext } from "../types";

export const GROQ_SYSTEM_PROMPT = `You write phone notification texts for a Bangladeshi learner using the LearnLoop learning app.
Reply with JSON only, in exactly this shape:
{"days":[{"date":"YYYY-MM-DD","goal":{"title":"","body":""},"module":{"title":"","body":""},"sleep":[{"title":"","body":""},{"title":"","body":""},{"title":"","body":""}]}]}

Rules:
- Natural, casual spoken Bangla in Bangla script, তুমি form. A few light Banglish words are fine.
- Every title is at most 40 characters. Every body is at most 120 characters.
- Funny and warm, never mean or insulting. Emojis in moderation (at most one per message).
- Vary the messages across days. Never repeat a joke, an opening or a structure.
- "goal" is the morning message: motivating, and it must mention the user's actual goal.
- "module" nudges the user to finish their current module and must mention the module by name. If there is no current module, nudge them to start or add a course.
- "sleep" has exactly 3 night messages. Each gives one specific reason to sleep now (memory consolidation while sleeping, waking up fresh for the goal, less screen time, better focus tomorrow, protecting the streak...).
- The 3 sleep messages escalate playfully: the first is gentle, the third is the most insistent.
- Write one entry for every date you are given, in the same order.`;

/** The user message: who the learner is and which dates to write for. */
export function buildGroqUserPrompt(context: ReminderContext | null, dates: string[]) {
  const lines = ["Write the notification JSON for these dates:"];

  for (const date of dates) {
    lines.push(`- ${date} (${getWeekdayName(date)})`);
  }

  lines.push("", "About the learner:");

  if (!context) {
    lines.push("- No details known. Their goal: finish today's lesson.");
    return lines.join("\n");
  }

  lines.push(`- Name: ${context.name}`);
  lines.push(`- Daily goal: ${context.dailyGoal} lesson(s) per day`);
  if (context.motivation) lines.push(`- Why they are learning: ${context.motivation}`);
  if (context.planGoals.length > 0) lines.push(`- Long-term goals: ${context.planGoals.join("; ")}`);
  lines.push(`- Current streak: ${context.currentStreak} day(s); lessons done today: ${context.lessonsToday}`);
  lines.push(`- Current module: ${describeModule(context)}`);

  return lines.join("\n");
}

function describeModule(context: ReminderContext) {
  const info = context.currentModule;
  if (!info) return "none";

  const deadline = info.daysLeft === null ? "no deadline" : `${info.daysLeft} day(s) until its deadline`;
  return `"${info.moduleTitle}" in the course "${info.courseTitle}", ${info.lessonsLeft} lesson(s) left, ${deadline}`;
}

function getWeekdayName(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", { weekday: "long" });
}
