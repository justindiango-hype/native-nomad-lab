"use client";

import type { ReactNode } from "react";
import type { InterestKey, TopicKey } from "@/content/copy";
import { track } from "@/lib/analytics";

export type Prefill = { mode: "join" | "enquiry"; interest?: InterestKey; topic?: TopicKey };

// Opens the sign-up popup with the visitor's choice already made.
export function NotifyButton({
  label,
  prefill,
  where,
  className = "link",
  children,
}: {
  label: string;
  prefill: Prefill;
  where: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a
      className={className}
      href="#join"
      data-prefill=""
      onClick={(e) => {
        e.preventDefault();
        track("interest_click", { where, mode: prefill.mode, interest: prefill.interest ?? "", topic: prefill.topic ?? "" });
        window.dispatchEvent(new CustomEvent<Prefill>("nnl:prefill", { detail: prefill }));
      }}
    >
      {children ?? label}
    </a>
  );
}
