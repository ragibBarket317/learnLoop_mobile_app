// Day dates from the API are "YYYY-MM-DD" strings, like in the web app (src/lib/dates.ts).
const DAY_IN_MS = 24 * 60 * 60 * 1000;

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayKey() {
  return toDateKey(new Date());
}

export function parseDateKey(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(dateKey: string, days: number) {
  const date = parseDateKey(dateKey);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

export function daysBetween(fromKey: string, toKey: string) {
  const diff = parseDateKey(toKey).getTime() - parseDateKey(fromKey).getTime();
  return Math.round(diff / DAY_IN_MS);
}

export function daysUntil(dateKey: string) {
  return daysBetween(todayKey(), dateKey);
}

/** "৭ ডিসে": dates inside Bangla text. */
export function formatDate(dateKey: string) {
  return parseDateKey(dateKey).toLocaleDateString("bn-BD", { month: "short", day: "numeric" });
}

/** "Dec 7": used on chips, which stay English. */
export function formatDateInEnglish(dateKey: string) {
  return parseDateKey(dateKey).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** For moments in time (ISO strings), e.g. when a notification was created. */
export function formatMomentInEnglish(isoDate: string) {
  return new Date(isoDate).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** "today", "tomorrow", "in 3 days": for deadline chips. */
export function formatRelativeDayInEnglish(dateKey: string) {
  const days = daysUntil(dateKey);

  if (days === 0) return "today";
  if (days === 1) return "tomorrow";
  if (days === -1) return "yesterday";
  if (days > 1) return `in ${days} days`;
  return `${Math.abs(days)} days ago`;
}

/** "৫ মিনিট আগে": how long ago something happened, in Bangla. */
export function formatTimeAgo(isoDate: string) {
  const minutes = Math.round((Date.now() - new Date(isoDate).getTime()) / 60000);

  if (minutes < 1) return "এইমাত্র";
  if (minutes < 60) return `${minutes} মিনিট আগে`;

  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} ঘণ্টা আগে`;

  return `${Math.round(hours / 24)} দিন আগে`;
}
