"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAY_INITIALS = ["S", "M", "T", "W", "T", "F", "S"];
const YEARS_PER_PAGE = 12;

function parseISODate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? null : date;
}

function toISODate(date: Date): string {
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Own month names rather than toLocaleDateString — locale-stable across SSR. */
function formatDisplay(date: Date): string {
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

interface DatePickerProps {
  /** ISO "YYYY-MM-DD", or "" for empty. */
  value: string;
  /** Shaped like a native input event so it drops into the same form wiring. */
  onChange: (event: { target: { value: string } }) => void;
  id?: string;
  placeholder?: string;
  /** ISO bounds — days outside them can't be picked. */
  min?: string;
  max?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * Drop-in replacement for <input type="date">. The native picker can't be
 * themed and lands as a bright OS panel on a dark form, so this renders its
 * own calendar on the popover surface — same trick as our <Select>.
 */
function DatePicker({
  value,
  onChange,
  id,
  placeholder = "Select a date…",
  min,
  max,
  disabled,
  className,
}: DatePickerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"day" | "month" | "year">("day");

  const selected = parseISODate(value);
  const minDate = min ? parseISODate(min) : null;
  const maxDate = max ? parseISODate(max) : null;

  const [cursor, setCursor] = useState(() => selected ?? new Date());

  // Reopening starts from whatever is currently selected, not where the user
  // happened to browse to last time.
  useEffect(() => {
    if (open) {
      setCursor(selected ?? new Date());
      setView("day");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on open/close
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  function isOutOfRange(date: Date): boolean {
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  }

  function commit(date: Date) {
    onChange({ target: { value: toISODate(date) } });
    setOpen(false);
  }

  function shiftMonth(delta: number) {
    setCursor(new Date(year, month + delta, 1));
  }

  const leadingBlanks = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, index) => new Date(year, month, index + 1));
  const yearPageStart = year - (((year % YEARS_PER_PAGE) + YEARS_PER_PAGE) % YEARS_PER_PAGE);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={() => setOpen((isOpen) => !isOpen)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-input bg-card px-3 text-left text-sm outline-none transition-colors hover:border-border-strong focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className={cn("truncate", !selected && "text-muted-foreground")}>
          {selected ? formatDisplay(selected) : placeholder}
        </span>
        <CalendarDays className="size-4 shrink-0 text-muted-foreground" />
      </button>

      {open && (
        <div
          role="dialog"
          className="animate-pop absolute z-50 mt-1.5 w-[17.5rem] rounded-lg border border-border bg-popover p-3 text-popover-foreground"
        >
          {/* ---- Caption: month + year, and the browse controls ---- */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setView(view === "day" ? "month" : "day")}
              className="flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium transition-colors hover:bg-secondary"
            >
              {MONTHS[month]} {year}
              <ChevronDown
                className={cn(
                  "size-3.5 text-muted-foreground transition-transform duration-200",
                  view !== "day" && "rotate-180",
                )}
              />
            </button>

            {view === "day" && (
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => shiftMonth(-1)}
                  aria-label="Previous month"
                  className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => shiftMonth(1)}
                  aria-label="Next month"
                  className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            )}

            {view === "year" && (
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => setCursor(new Date(year - YEARS_PER_PAGE, month, 1))}
                  aria-label="Earlier years"
                  className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCursor(new Date(year + YEARS_PER_PAGE, month, 1))}
                  aria-label="Later years"
                  className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            )}
          </div>

          {/* ---- Days ---- */}
          {view === "day" && (
            <>
              <div className="mt-3 grid grid-cols-7 gap-0.5">
                {WEEKDAY_INITIALS.map((initial, index) => (
                  <span
                    key={index}
                    className="flex h-7 items-center justify-center text-[11px] font-medium text-muted-foreground"
                  >
                    {initial}
                  </span>
                ))}
                {Array.from({ length: leadingBlanks }, (_, index) => (
                  <span key={`blank-${index}`} />
                ))}
                {days.map((day) => {
                  const isSelected = !!selected && isSameDay(day, selected);
                  const outOfRange = isOutOfRange(day);
                  return (
                    <button
                      key={day.getDate()}
                      type="button"
                      disabled={outOfRange}
                      onClick={() => commit(day)}
                      aria-pressed={isSelected}
                      className={cn(
                        "flex h-8 items-center justify-center rounded-md text-[13px] tabular-nums transition-colors",
                        isSelected
                          ? "bg-primary font-medium text-primary-foreground"
                          : "hover:bg-secondary",
                        outOfRange && "cursor-not-allowed opacity-30 hover:bg-transparent",
                      )}
                    >
                      {day.getDate()}
                    </button>
                  );
                })}
              </div>

              <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onChange({ target: { value: "" } });
                    setOpen(false);
                  }}
                  className="rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const today = new Date();
                    if (!isOutOfRange(today)) commit(today);
                  }}
                  className="rounded-md px-2 py-1 text-xs font-medium text-accent transition-colors hover:bg-secondary"
                >
                  Today
                </button>
              </div>
            </>
          )}

          {/* ---- Months ---- */}
          {view === "month" && (
            <div className="mt-3 grid grid-cols-3 gap-1">
              {MONTHS.map((name, index) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => {
                    setCursor(new Date(year, index, 1));
                    setView("day");
                  }}
                  className={cn(
                    "rounded-md px-2 py-2 text-[13px] transition-colors",
                    index === month ? "bg-secondary font-medium" : "hover:bg-secondary",
                  )}
                >
                  {name.slice(0, 3)}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setView("year")}
                className="col-span-3 mt-1 rounded-md border border-border px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                Pick a year
              </button>
            </div>
          )}

          {/* ---- Years ---- */}
          {view === "year" && (
            <div className="mt-3 grid grid-cols-3 gap-1">
              {Array.from({ length: YEARS_PER_PAGE }, (_, index) => yearPageStart + index).map(
                (candidate) => (
                  <button
                    key={candidate}
                    type="button"
                    onClick={() => {
                      setCursor(new Date(candidate, month, 1));
                      setView("month");
                    }}
                    className={cn(
                      "rounded-md px-2 py-2 text-[13px] tabular-nums transition-colors",
                      candidate === year ? "bg-secondary font-medium" : "hover:bg-secondary",
                    )}
                  >
                    {candidate}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export { DatePicker };
