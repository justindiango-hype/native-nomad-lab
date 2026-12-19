"use client";

import { useEffect, useId, useRef, useState } from "react";
import { copy, type InterestKey, type TopicKey } from "@/content/copy";
import type { Locale } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import type { Prefill } from "./notify-button";

// A popup, centred on every screen, that asks one question at a time.
// Early access: interests → name → email → phone → language. Enquiry: topic → name → email → phone → message.
// Choices are large tap targets, never small checkboxes. Every link to #join on the page opens it.
type Mode = "join" | "enquiry";
type Status = "idle" | "sending" | "ok" | "error";
type Step = "interests" | "topic" | "name" | "email" | "phone" | "lang" | "message";

const FLOWS: Record<Mode, Step[]> = {
  join: ["interests", "name", "email", "phone", "lang"],
  enquiry: ["topic", "name", "email", "phone", "message"],
};
const INTERESTS: InterestKey[] = ["courses", "lab", "shop", "community", "services", "calendar", "field"];
const TOPICS: TopicKey[] = ["bespoke", "compounding", "private", "other"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;
const ENDPOINT = "/api/join";
const CONTACT = "connect@nativenomadlab.com";

export function JoinForm({ lang }: { lang: Locale }) {
  const t = copy[lang].join;
  const uid = useId();
  const stepRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const moved = useRef(false);

  const [started, setStarted] = useState(false);
  const [mode, setMode] = useState<Mode>("join");
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [interests, setInterests] = useState<InterestKey[]>([]);
  const [topic, setTopic] = useState<TopicKey>("bespoke");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [prefLang, setPrefLang] = useState<Locale>(lang);
  const [company, setCompany] = useState(""); // honeypot
  const [error, setError] = useState("");

  const flow = FLOWS[mode];
  const step = flow[index];
  const last = index === flow.length - 1;

  function begin(m: Mode, at = 0) {
    setMode(m);
    setIndex(at);
    setError("");
    setStatus("idle");
    setStarted(true);
    moved.current = true;
    track("form_start", { mode: m });
  }

  // The cards above ("Notify me", "Enquire") open the form with their choice already made.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const p = (e as CustomEvent<Prefill>).detail;
      if (p.interest) setInterests((cur) => (cur.includes(p.interest!) ? cur : [...cur, p.interest!]));
      if (p.topic) setTopic(p.topic);
      begin(p.mode);
    };
    window.addEventListener("nnl:prefill", onPrefill);
    return () => window.removeEventListener("nnl:prefill", onPrefill);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Open and close the native modal: centred, focus kept inside, Esc closes it.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (started && !d.open) d.showModal();
    if (!started && d.open) d.close();
    document.documentElement.classList.toggle("modal-open", started);
  }, [started]);

  function close() {
    setStarted(false);
    if (status === "ok") {
      setStatus("idle");
      setIndex(0);
    }
  }

  // Every link to #join (hero, header, menu) opens the popup instead of scrolling.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href$='#join']");
      if (!a || a.hasAttribute("data-prefill")) return;
      e.preventDefault();
      begin("join");
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Each new question takes focus, so the keyboard flows straight through.
  useEffect(() => {
    if (!moved.current || !started) return;
    const el = stepRef.current?.querySelector<HTMLElement>("input:not([type=hidden]), textarea, [aria-pressed=true], .choice");
    window.setTimeout(() => el?.focus({ preventScroll: true }), 60);
  }, [started, index, mode]);

  useEffect(() => {
    if (status === "ok") doneRef.current?.focus();
  }, [status]);

  function check(): string {
    if (step === "interests" && interests.length === 0) return t.errInterests;
    if (step === "name" && name.trim().length < 2) return t.errName;
    if (step === "email" && !EMAIL_RE.test(email.trim())) return t.errEmail;
    if (step === "phone" && phone.trim() && !PHONE_RE.test(phone.trim())) return t.errPhone;
    if (step === "message" && message.trim().length < 10) return t.errMessage;
    return "";
  }

  async function next(e?: React.FormEvent) {
    e?.preventDefault();
    const problem = check();
    setError(problem);
    if (problem) return;
    if (!last) {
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
          phone: phone.trim(),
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
    if (index === 0) close();
    else setIndex((i) => i - 1);
  }

  const toggle = (k: InterestKey) => {
    setError("");
    setInterests((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]));
  };

  const errId = `${uid}-err`;
  const described = error ? errId : undefined;
  const invalid = error ? true : undefined;
  const fieldId = `${uid}-${step}`;
  const titleId = `${uid}-title`;

  // Single-choice questions move on as soon as one is tapped.
  const pick = (fn: () => void) => {
    fn();
    setError("");
    window.setTimeout(() => setIndex((i) => Math.min(i + 1, flow.length - 1)), 220);
  };

  const choices =
    step === "interests"
      ? INTERESTS.map((k) => ({ key: k, label: t.interests[k], on: interests.includes(k), act: () => toggle(k) }))
      : step === "topic"
        ? TOPICS.map((k) => ({ key: k, label: t.topics[k], on: topic === k, act: () => pick(() => setTopic(k)) }))
        : step === "lang"
          ? (["en", "ar"] as Locale[]).map((l) => ({ key: l, label: t.langs[l], on: prefLang === l, act: () => setPrefLang(l) }))
          : [];

  return (
    <>
      <div className="flow flow--start">
        <button type="button" className="btn" onClick={() => begin("join")}>
          {t.start}
        </button>
        <button type="button" className="flow-switch" onClick={() => begin("enquiry")}>
          {t.startEnquiry}
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className="join-modal"
        aria-labelledby={titleId}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="modal-panel">
          <div className="modal-top">
            <p className="modal-title" id={titleId}>
              {mode === "join" ? t.title : t.tabs.enquiry}
            </p>
            <button type="button" className="flow-switch modal-close" onClick={close}>
              {t.close}
            </button>
          </div>

          {status === "ok" ? (
            <div className="flow-step" role="status">
              <h3 ref={doneRef} tabIndex={-1} className="flow-q">
                {t.okTitle}
              </h3>
              <p className="flow-note">{mode === "join" ? t.okJoin : t.okEnquiry}</p>
              <div className="flow-actions">
                <button type="button" className="btn" onClick={close}>
                  {t.done}
                </button>
              </div>
            </div>
          ) : started ? (
            <form className="flow" onSubmit={next} noValidate>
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
                      {step === "name" ? t.qName : step === "email" ? t.qEmail : step === "phone" ? t.qPhone : t.qMessage}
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
                        value={step === "name" ? name : step === "email" ? email : phone}
                        onChange={(e) => (step === "name" ? setName : step === "email" ? setEmail : setPhone)(e.target.value)}
                        type={step === "email" ? "email" : step === "phone" ? "tel" : "text"}
                        inputMode={step === "email" ? "email" : step === "phone" ? "tel" : undefined}
                        autoComplete={step === "name" ? "name" : step === "email" ? "email" : "tel"}
                        dir={step === "name" ? undefined : "ltr"}
                        aria-invalid={invalid}
                        aria-describedby={described}
                      />
                    )}
                    {step === "phone" ? <p className="flow-note">{t.phoneHint}</p> : null}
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
                <button className="btn" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? t.sending : last ? (mode === "join" ? t.submitJoin : t.submitEnquiry) : t.next}
                </button>
                <button type="button" className="flow-switch" onClick={back}>
                  {index === 0 ? t.close : t.back}
                </button>
              </div>

              {last ? (
                <p className="consent">
                  {t.consent} <a href={`/${lang}/privacy/`}>{t.privacy}</a>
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
          ) : null}
        </div>
      </dialog>
    </>
  );
}
