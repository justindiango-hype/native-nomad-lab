"use client";

import { useEffect, useId, useRef, useState } from "react";
import { copy, type InterestKey } from "@/content/copy";
import { landing } from "@/content/landing";
import type { Locale } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import { withBase } from "@/lib/base";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTACT = "connect@nativenomadlab.com";

// Name, email and one choice, saved through functions/api/join.ts as a mailing-list sign-up.
export function WaitlistForm({ lang }: { lang: Locale }) {
  const t = landing[lang].waitlist;
  const c = copy[lang].join;
  const id = useId();
  const doneRef = useRef<HTMLParagraphElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState<InterestKey>(t.options[0][0]);
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  useEffect(() => {
    if (status === "ok") doneRef.current?.focus();
  }, [status]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const found = {
      name: name.trim().length < 2 ? c.errName : undefined,
      email: EMAIL_RE.test(email.trim()) ? undefined : c.errEmail,
    };
    setErrors(found);
    if (found.name || found.email) {
      document.getElementById(`${id}-${found.name ? "name" : "email"}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(withBase("/api/join"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "join", name: name.trim(), email: email.trim(), interests: [interest], lang, pageLang: lang, company }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error("bad response");
      track("form_submit", { mode: "join", interests: interest });
      setStatus("ok");
    } catch {
      track("form_error", { mode: "join" });
      setStatus("error");
    }
  }

  if (status === "ok")
    return (
      <p className="waitlist-ok" role="status" tabIndex={-1} ref={doneRef}>
        {t.ok}
      </p>
    );

  const field = (key: "name" | "email", value: string, set: (v: string) => void) => (
    <div>
      <label className="field-label" htmlFor={`${id}-${key}`}>
        {t[key]}
      </label>
      <input
        id={`${id}-${key}`}
        className="input"
        type={key === "email" ? "email" : "text"}
        autoComplete={key}
        dir={key === "email" ? "ltr" : undefined}
        maxLength={key === "email" ? 200 : 120}
        required
        value={value}
        onChange={(e) => set(e.target.value)}
        aria-invalid={errors[key] ? true : undefined}
        aria-describedby={errors[key] ? `${id}-${key}-err` : undefined}
      />
      {errors[key] ? (
        <span className="err" id={`${id}-${key}-err`}>
          {errors[key]}
        </span>
      ) : null}
    </div>
  );

  return (
    <form className="waitlist" onSubmit={submit} noValidate>
      {field("name", name, setName)}
      {field("email", email, setEmail)}
      <div>
        <label className="field-label" htmlFor={`${id}-interest`}>
          {t.curious}
        </label>
        <div className="waitlist-pick">
          <select id={`${id}-interest`} className="select" value={interest} onChange={(e) => setInterest(e.target.value as InterestKey)}>
            {t.options.map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {/* Honeypot: people never see or fill this, bots do */}
      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
        </label>
      </div>
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? c.sending : t.submit}
      </button>
      <p className="consent">
        {c.consent} <a href={withBase(`/${lang}/privacy/`)}>{c.privacy}</a>
      </p>
      <div aria-live="polite">
        {status === "error" ? (
          <p className="err">
            {c.errTitle} {c.errBody}{" "}
            <a href={`mailto:${CONTACT}`} dir="ltr">
              {CONTACT}
            </a>
          </p>
        ) : null}
      </div>
    </form>
  );
}
