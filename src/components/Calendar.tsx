import { useState } from "react";
import { isoToday, longDate, monthDays, monthLabel } from "../lib/calendar";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const monthsAhead = 3;

/** Rendered only in the browser, because it starts from today. */
export function Calendar({ value, onChange }: { value: string; onChange: (iso: string) => void }) {
  const [today] = useState(isoToday);
  const [offset, setOffset] = useState(0);
  const [startYear, startMonth] = today.split("-").map(Number);
  const first = new Date(startYear, startMonth - 1 + offset, 1);
  const [year, month] = [first.getFullYear(), first.getMonth()];
  const { blanks, days } = monthDays(year, month, today);
  const arrow = "flex size-11 items-center justify-center border-2 border-line text-wine transition-colors hover:border-wine disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-line";

  return (
    <div>
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Previous month" disabled={offset === 0} onClick={() => setOffset(offset - 1)} className={arrow}>
          <ArrowLeftIcon />
        </button>
        <p className="title-md" aria-live="polite">{monthLabel(year, month)}</p>
        <button type="button" aria-label="Next month" disabled={offset === monthsAhead} onClick={() => setOffset(offset + 1)} className={arrow}>
          <ArrowRightIcon />
        </button>
      </div>
      <div aria-hidden="true" className="mt-5 grid grid-cols-7 text-center text-tiny text-muted">
        {weekdays.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div role="group" aria-label={monthLabel(year, month)} className="mt-2 grid grid-cols-7 gap-1">
        {Array.from({ length: blanks }, (_, index) => (
          <span key={index} />
        ))}
        {days.map((day) => (
          <button
            key={day.iso}
            type="button"
            disabled={day.closed}
            aria-label={longDate(day.iso)}
            aria-pressed={value === day.iso}
            onClick={() => onChange(day.iso)}
            className="flex h-11 items-center justify-center font-medium transition-colors hover:bg-blush disabled:cursor-not-allowed disabled:text-rose disabled:hover:bg-transparent aria-pressed:bg-wine aria-pressed:text-white sm:h-12"
          >
            {day.date}
          </button>
        ))}
      </div>
    </div>
  );
}
