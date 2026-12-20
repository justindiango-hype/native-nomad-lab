"use client";

import { useMemo, useState } from "react";
import { calendarUi, entries, type Entry, type EntryType } from "@/content/calendar";
import type { Locale } from "@/lib/i18n";
import { withBase } from "@/lib/base";

// Brief p.10, Calendar: list and month views, a filter by type, and for each entry its date, place,
// short note, a Book link for Lab entries and "Add to calendar". With JavaScript off the list shows in full.
type View = "list" | "month";
const TYPES: ("all" | EntryType)[] = ["all", "exhibition", "event", "competition", "lab"];

const fmtLocale = (lang: Locale) => (lang === "ar" ? "ar-AE-u-nu-arab" : "en-GB");
const dayOf = (iso: string) => iso.slice(0, 10);
const monthOf = (iso: string) => iso.slice(0, 7);

function monthName(lang: Locale, ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(fmtLocale(lang), { month: "long", year: "numeric", timeZone: "UTC" });
}

// An .ics file for one entry, made in the browser. Times are Dubai time (UTC+4, no daylight saving).
function icsHref(e: Entry) {
  const stamp = (iso: string) => iso.replace(/[-:]/g, "");
  const nextDay = (d: string) => {
    const t = new Date(`${d}T00:00:00Z`);
    t.setUTCDate(t.getUTCDate() + 1);
    return t.toISOString().slice(0, 10).replace(/-/g, "");
  };
  const toUtc = (iso: string, addHours = 0) => {
    const t = new Date(`${iso}:00+04:00`);
    t.setUTCHours(t.getUTCHours() + addHours);
    return t.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  };
  const when = e.allDay
    ? [`DTSTART;VALUE=DATE:${stamp(e.start)}`, `DTEND;VALUE=DATE:${nextDay(e.end ?? e.start)}`]
    : [`DTSTART:${toUtc(e.start)}`, `DTEND:${toUtc(e.start, 2)}`];
  const esc = (s: string) => s.replace(/[\\,;]/g, (c) => `\\${c}`);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Native Nomad Lab//Calendar//EN",
    "BEGIN:VEVENT",
    `UID:${e.id}@nativenomadlab.com`,
    `DTSTAMP:${toUtc("2027-01-01T00:00")}`,
    ...when,
    `SUMMARY:${esc(e.title)}`,
    `DESCRIPTION:${esc(e.note)}`,
    `LOCATION:${esc(e.place)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
}

function EntryRow({ lang, e }: { lang: Locale; e: Entry }) {
  const t = calendarUi[lang];
  return (
    <li className="cal-entry">
      <p className="cal-when">{e.when}</p>
      <div className="cal-what">
        <p className="upcoming-type">
          <span className="upcoming-dot" aria-hidden="true" />
          {t.types[e.type]}
        </p>
        <h3 dir="auto">{e.title}</h3>
        <p>
          {e.note} · {e.place}
        </p>
      </div>
      <div className="cal-actions">
        {e.book ? (
          <a className="btn btn--sm" href={withBase(`/${lang}/${e.book}/`)}>
            {t.book}
          </a>
        ) : null}
        <a className="link cal-add" href={icsHref(e)} download={`${e.id}.ics`}>
          {t.add}
        </a>
      </div>
    </li>
  );
}

export function CalendarView({ lang }: { lang: Locale }) {
  const t = calendarUi[lang];
  const all = useMemo(() => entries(lang).sort((a, b) => a.start.localeCompare(b.start)), [lang]);
  const [type, setType] = useState<"all" | EntryType>("all");
  const [view, setView] = useState<View>("list");
  const shown = all.filter((e) => type === "all" || e.type === type);

  // months from the first entry to the last, for the month view
  const months = useMemo(() => {
    const first = monthOf(all[0].start);
    const last = monthOf(all[all.length - 1].end ?? all[all.length - 1].start);
    const out: string[] = [];
    let [y, m] = first.split("-").map(Number);
    while (`${y}-${String(m).padStart(2, "0")}` <= last) {
      out.push(`${y}-${String(m).padStart(2, "0")}`);
      m += 1;
      if (m > 12) {
        m = 1;
        y += 1;
      }
    }
    return out;
  }, [all]);
  const [mi, setMi] = useState(0);

  const groups = shown.reduce<Record<string, Entry[]>>((acc, e) => {
    (acc[monthOf(e.start)] ??= []).push(e);
    return acc;
  }, {});

  return (
    <div className="cal">
      <div className="shop-tools">
        {/* Phones: the types in one dropdown */}
        <label className="pick">
          <span className="sr-only">{t.types.all}</span>
          <select className="pick-select" value={type} onChange={(e) => setType(e.target.value as "all" | EntryType)}>
            {TYPES.map((k) => (
              <option key={k} value={k}>
                {t.types[k]}
              </option>
            ))}
          </select>
        </label>
        <div className="shop-cats pick-wide" role="group" aria-label={t.types.all}>
          {TYPES.map((k) => (
            <button key={k} type="button" className="shop-cat" aria-pressed={type === k} onClick={() => setType(k)}>
              {t.types[k]}
            </button>
          ))}
        </div>
        <div className="shop-cats" role="group" aria-label={`${t.list} / ${t.month}`}>
          {(["list", "month"] as View[]).map((v) => (
            <button key={v} type="button" className="shop-cat" aria-pressed={view === v} onClick={() => setView(v)}>
              {t[v]}
            </button>
          ))}
        </div>
      </div>

      {!shown.length ? (
        <p className="shop-none" role="status">
          {t.none}
        </p>
      ) : view === "list" ? (
        Object.entries(groups).map(([ym, list]) => (
          <section key={ym} className="cal-month" aria-label={monthName(lang, ym)}>
            <h2>{monthName(lang, ym)}</h2>
            <ul className="cal-list">
              {list.map((e) => (
                <EntryRow key={e.id} lang={lang} e={e} />
              ))}
            </ul>
          </section>
        ))
      ) : (
        <MonthGrid lang={lang} ym={months[mi]} list={shown} onPrev={mi > 0 ? () => setMi(mi - 1) : undefined} onNext={mi < months.length - 1 ? () => setMi(mi + 1) : undefined} />
      )}
    </div>
  );
}

function MonthGrid({ lang, ym, list, onPrev, onNext }: { lang: Locale; ym: string; list: Entry[]; onPrev?: () => void; onNext?: () => void }) {
  const t = calendarUi[lang];
  const [y, m] = ym.split("-").map(Number);
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7; // weeks start on Monday
  // short day names on wide screens, one letter on phones (1 February 2027 is a Monday)
  const weekday = (i: number, style: "short" | "narrow") =>
    new Date(Date.UTC(2027, 1, 1 + i)).toLocaleDateString(fmtLocale(lang), { weekday: style, timeZone: "UTC" });
  const weekdays = Array.from({ length: 7 }, (_, i) => [weekday(i, "short"), weekday(i, "narrow")]);
  const on = (d: number) => {
    const day = `${ym}-${String(d).padStart(2, "0")}`;
    return list.filter((e) => dayOf(e.start) <= day && day <= dayOf(e.end ?? e.start));
  };
  const num = (n: number) => n.toLocaleString(fmtLocale(lang));
  // Tapping a day with something on shows its entries under the month; the first such day is shown to start
  const firstOn = Array.from({ length: days }, (_, i) => i + 1).find((d) => on(d).length) ?? 0;
  const [picked, setPicked] = useState<{ ym: string; d: number } | null>(null);
  const day = picked && picked.ym === ym && on(picked.d).length ? picked.d : firstOn;
  const dayLabel = (d: number) =>
    new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(fmtLocale(lang), { day: "numeric", month: "long", timeZone: "UTC" });
  return (
    <div className="cal-grid-wrap">
      <div className="cal-grid-head">
        <button type="button" className="cal-nav" onClick={onPrev} disabled={!onPrev} aria-label={t.prev}>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <h2 aria-live="polite">{monthName(lang, ym)}</h2>
        <button type="button" className="cal-nav" onClick={onNext} disabled={!onNext} aria-label={t.next}>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
      <ol className="cal-grid">
        {weekdays.map(([w, n]) => (
          <li key={w} className="cal-wd" aria-hidden="true">
            <span className="cal-wd-long">{w}</span>
            <span className="cal-wd-short">{n}</span>
          </li>
        ))}
        {Array.from({ length: lead }, (_, i) => (
          <li key={`x${i}`} className="cal-day cal-day--empty" aria-hidden="true" />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const items = on(i + 1);
          return (
            <li key={i} className={`cal-day${items.length ? " cal-day--on" : ""}`} data-picked={items.length > 0 && day === i + 1}>
              {items.length ? (
                <button type="button" className="cal-day-btn" aria-pressed={day === i + 1} aria-label={`${dayLabel(i + 1)}: ${items.map((e) => e.title).join(", ")}`} onClick={() => setPicked({ ym, d: i + 1 })}>
                  <span className="cal-num">{num(i + 1)}</span>
                  {items.map((e) => (
                    <span key={e.id} className="cal-chip" dir="auto">
                      <span className="upcoming-dot" aria-hidden="true" />
                      <span className="cal-chip-text">{e.title}</span>
                    </span>
                  ))}
                </button>
              ) : (
                <span className="cal-num">{num(i + 1)}</span>
              )}
            </li>
          );
        })}
      </ol>
      {day ? (
        <div className="cal-day-detail" aria-live="polite">
          <h3>{dayLabel(day)}</h3>
          <ul className="cal-list">
            {on(day).map((e) => (
              <EntryRow key={e.id} lang={lang} e={e} />
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
