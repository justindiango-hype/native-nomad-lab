"use client";

import { useEffect, useId, useRef, useState } from "react";
import { copy, type InterestKey, type TopicKey } from "@/content/copy";
import type { Locale } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import type { Prefill } from "./notify-button";
import { withBase } from "@/lib/base";

// Sits in the sign-up section and asks one question at a time.
// Mailing list: interests → name → email → language. Enquiry: topic → name → email → message.
// Choices are large tap targets, never small checkboxes. Links elsewhere on the page scroll here.
type Mode = "join" | "enquiry";
type Status = "idle" | "sending" | "ok" | "error";
type Step = "interests" | "topic" | "name" | "email" | "lang" | "message";

const FLOWS: Record<Mode, Step[]> = {
  join: ["interests", "name", "email", "lang"],
  enquiry: ["topic", "name", "email", "message"],
};
const INTERESTS: InterestKey[] = ["courses", "lab", "shop", "community", "services", "calendar", "field"];
const TOPICS: TopicKey[] = ["bespoke", "compounding", "private", "other"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ENDPOINT = withBase("/api/join");
const CONTACT = "connect@nativenomadlab.com";

// On other pages the form can open already set up: the mailing list with that page's interest
// chosen, or an enquiry with its topic. A fixed topic skips the topic question; `only` keeps one kind of form.
// `topicSwitch` shows the topics as a small switch above the form, in place of a question of their own.
export type FormSetup = { mode?: Mode; interests?: InterestKey[]; topic?: TopicKey; topics?: TopicKey[]; only?: boolean; topicSwitch?: boolean; topicNames?: Partial<Record<TopicKey, string>> };

export function JoinForm({ lang, setup = {} }: { lang: Locale; setup?: FormSetup }) {
  const t = copy[lang].join;
  const topicList = setup.topics ?? TOPICS;
  const fixedTopic = (setup.only && setup.topic && !setup.topics) || setup.topicSwitch;
  const uid = useId();
  const stepRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const [mode, setMode] = useState<Mode>(setup.mode ?? "join");
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [interests, setInterests] = useState<InterestKey[]>(setup.interests ?? []);
  const [topic, setTopic] = useState<TopicKey>(setup.topic ?? topicList[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [prefLang, setPrefLang] = useState<Locale>(lang);
  const [company, setCompany] = useState(""); // honeypot
  const [error, setError] = useState("");

  const flow = mode === "enquiry" && fixedTopic ? FLOWS.enquiry.slice(1) : FLOWS[mode];
  const step = flow[index];
  const last = index === flow.length - 1;

  function begin(m: Mode, at = 0) {
    setMode(m);
    setIndex(at);
    setError("");
    setStatus("idle");
    moved.current = true;
    track("form_start", { mode: m });
  }

  // The cards above ("Notify me", "Enquire") open the form with their choice already made.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const p = (e as CustomEvent<Prefill>).detail;
      if (p.interest) setInterests((cur) => (cur.includes(p.interest!) ? cur : [...cur, p.interest!]));
      if (p.topic && (!setup.only || topicList.includes(p.topic))) setTopic(p.topic);
      begin(setup.only ? (setup.mode ?? "join") : p.mode);
    };
    window.addEventListener("nnl:prefill", onPrefill);
    return () => window.removeEventListener("nnl:prefill", onPrefill);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Each new question takes focus, so the keyboard flows straight through.
  useEffect(() => {
    if (!moved.current) return;
    const el = stepRef.current?.querySelector<HTMLElement>("input:not([type=hidden]), textarea, [aria-pressed=true], .choice");
    window.setTimeout(() => el?.focus({ preventScroll: true }), 60);
  }, [index, mode]);

  useEffect(() => {
    if (status === "ok") doneRef.current?.focus();
  }, [status]);

  function check(): string {
    if (step === "interests" && interests.length === 0) return t.errInterests;
    if (step === "name" && name.trim().length < 2) return t.errName;
    if (step === "email" && !EMAIL_RE.test(email.trim())) return t.errEmail;
    if (step === "message" && message.trim().length < 10) return t.errMessage;
    return "";
  }

  async function next(e?: React.FormEvent) {
    e?.preventDefault();
    const problem = check();
    setError(problem);
    if (problem) return;
    if (!last) {
      moved.current = true;
      setIndex((i) => i + 1);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: mode,
          name: name.trim(),
          email: email.trim(),
          message: mode === "enquiry" ? message.trim() : "",
          topic: mode === "enquiry" ? topic : undefined,
          interests: mode === "join" ? interests : [],
          lang: prefLang,
          pageLang: lang,
          company,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error("bad response");
      track("form_submit", { mode, interests: interests.join(",") });
      setStatus("ok");
    } catch {
      track("form_error", { mode });
      setStatus("error");
    }
  }

  function back() {
    setError("");
    moved.current = true;
    if (index > 0) setIndex((i) => i - 1);
  }

  const toggle = (k: InterestKey) => {
    setError("");
    setInterests((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]));
  };

  const errId = `${uid}-err`;
  const described = error ? errId : undefined;
  const invalid = error ? true : undefined;
  const fieldId = `${uid}-${step}`;

  // Single-choice questions move on as soon as one is tapped.
  const pick = (fn: () => void) => {
    fn();
    setError("");
    moved.current = true;
    window.setTimeout(() => setIndex((i) => Math.min(i + 1, flow.length - 1)), 220);
  };

  const choices =
    step === "interests"
      ? INTERESTS.map((k) => ({ key: k, label: t.interests[k], on: interests.includes(k), act: () => toggle(k) }))
      : step === "topic"
        ? topicList.map((k) => ({ key: k, label: t.topics[k], on: topic === k, act: () => pick(() => setTopic(k)) }))
        : step === "lang"
          ? (["en", "ar"] as Locale[]).map((l) => ({ key: l, label: t.langs[l], on: prefLang === l, act: () => setPrefLang(l) }))
          : [];

  const restart = () => {
    setStatus("idle");
    setIndex(0);
    setInterests(setup.interests ?? []);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="flow-inline">
      {status === "ok" ? (
        <div className="flow-step" role="status">
          <h3 ref={doneRef} tabIndex={-1} className="flow-q">
            {t.okTitle}
          </h3>
          <p className="flow-note">{mode === "join" ? t.okJoin : t.okEnquiry}</p>
          <div className="flow-actions">
            <button type="button" className="flow-switch" onClick={restart}>
              {t.back}
            </button>
          </div>
        </div>
      ) : (
        <form className="flow" onSubmit={next} noValidate>
          {setup.topicSwitch && mode === "enquiry" ? (
            <div className="topic-switch" role="group" aria-label={t.qTopic}>
              {topicList.map((k) => (
                <button key={k} type="button" className="shop-cat" aria-pressed={topic === k} onClick={() => setTopic(k)}>
                  {setup.topicNames?.[k] ?? t.topics[k]}
                </button>
              ))}
            </div>
          ) : null}
          <div
            className="flow-progress"
            role="progressbar"
            aria-label={t.progress}
            aria-valuemin={1}
            aria-valuemax={flow.length}
            aria-valuenow={index + 1}
          >
            <span style={{ transform: `scaleX(${(index + 1) / flow.length})` }} />
          </div>

          <div className="flow-step" key={`${mode}-${step}`} ref={stepRef}>
            {choices.length ? (
              <div role="group" aria-labelledby={`${fieldId}-q`} aria-describedby={described}>
                <p className="flow-q" id={`${fieldId}-q`}>
                  {step === "interests" ? t.qInterests : step === "topic" ? t.qTopic : t.qLang}
                </p>
                {step === "interests" ? <p className="flow-note flow-note--top">{t.pickMany}</p> : null}
                <div className={`choices${step === "topic" ? " choices--list" : ""}`}>
                  {choices.map((c) => (
                    <button key={c.key} type="button" className="choice" aria-pressed={c.on} onClick={c.act}>
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <label className="flow-q" htmlFor={fieldId}>
                  {step === "name" ? t.qName : step === "email" ? t.qEmail : t.qMessage}
                </label>
                {step === "message" ? (
                  <textarea
                    id={fieldId}
                    className="textarea"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={invalid}
                    aria-describedby={described}
                  />
                ) : (
                  <input
                    id={fieldId}
                    className="input"
                    value={step === "name" ? name : email}
                    onChange={(e) => (step === "name" ? setName : setEmail)(e.target.value)}
                    type={step === "email" ? "email" : "text"}
                    inputMode={step === "email" ? "email" : undefined}
                    autoComplete={step === "name" ? "name" : "email"}
                    dir={step === "name" ? undefined : "ltr"}
                    aria-invalid={invalid}
                    aria-describedby={described}
                  />
                )}
              </>
            )}
            <div aria-live="polite">
              {error ? (
                <span className="err" id={errId}>
                  {error}
                </span>
              ) : null}
            </div>
          </div>

          {/* Honeypot: people never see or fill this, bots do */}
          <div className="hp" aria-hidden="true">
            <label>
              Company
              <input name="company" type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
            </label>
          </div>

          <div className="flow-actions">
            <button className={last ? "btn" : "btn btn--quiet"} type="submit" disabled={status === "sending"}>
              {status === "sending" ? t.sending : last ? (mode === "join" ? t.submitJoin : t.submitEnquiry) : t.next}
            </button>
            {index > 0 ? (
              <button type="button" className="flow-switch" onClick={back}>
                {t.back}
              </button>
            ) : setup.only ? null : (
              <button type="button" className="flow-switch" onClick={() => begin(mode === "join" ? "enquiry" : "join")}>
                {mode === "join" ? t.startEnquiry : t.start}
              </button>
            )}
          </div>

          {last ? (
            <p className="consent">
              {t.consent} <a href={withBase(`/${lang}/privacy/`)}>{t.privacy}</a>
            </p>
          ) : null}
          <div aria-live="polite">
            {status === "error" ? (
              <p className="err">
                <strong>{t.errTitle}</strong> {t.errBody}{" "}
                <a href={`mailto:${CONTACT}`} dir="ltr">
                  {CONTACT}
                </a>
              </p>
            ) : null}
          </div>
        </form>
      )}
    </div>
  );
}
