export type Day = { iso: string; date: number; closed: boolean };

const pad = (value: number) => String(value).padStart(2, "0");
const toIso = (year: number, month: number, date: number) => `${year}-${pad(month + 1)}-${pad(date)}`;

export const isoToday = () => {
  const now = new Date();
  return toIso(now.getFullYear(), now.getMonth(), now.getDate());
};

/** Days of a month, Monday first, with empty slots before the 1st. Sundays and past days are closed. */
export function monthDays(year: number, month: number, today: string) {
  const blanks = (new Date(year, month, 1).getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  const days: Day[] = Array.from({ length: count }, (_, index) => {
    const iso = toIso(year, month, index + 1);
    return { iso, date: index + 1, closed: iso <= today || new Date(year, month, index + 1).getDay() === 0 };
  });
  return { blanks, days };
}

export const monthLabel = (year: number, month: number) => new Date(year, month, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" });

export function longDate(iso: string) {
  const [year, month, date] = iso.split("-").map(Number);
  return new Date(year, month - 1, date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}
