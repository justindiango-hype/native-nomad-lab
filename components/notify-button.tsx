"use client";

import type { ReactNode } from "react";
import type { InterestKey, TopicKey } from "@/content/copy";
import { track } from "@/lib/analytics";

export type Prefill = { mode: "join" | "enquiry"; interest?: InterestKey; topic?: TopicKey };

// Scrolls to the sign-up section with the visitor's choice already made.
export function NotifyButton({
  label,
  prefill,
  where,
  className = "link",
  tabIndex,
  children,
}: {
  label: string;
  prefill: Prefill;
  where: string;
  className?: string;
  tabIndex?: number;
  children?: ReactNode;
}) {
  return (
    <a
      className={className}
      href="#join"
      tabIndex={tabIndex}
      data-prefill=""
      onClick={() => {
        track("interest_click", { where, mode: prefill.mode, interest: prefill.interest ?? "", topic: prefill.topic ?? "" });
        window.dispatchEvent(new CustomEvent<Prefill>("nnl:prefill", { detail: prefill }));
      }}
    >
      {children ?? label}
    </a>
  );
}
