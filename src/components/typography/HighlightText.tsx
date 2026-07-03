"use client";

import { useState, type MouseEventHandler, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export type HighlightTextType =
  | "italicShadow"
  | "blurWord"
  | "marker"
  | "doodle"
  | "boxed"
  | "underline"
  | "iconBadge";

interface HighlightTextProps {
  children: ReactNode;
  type: HighlightTextType;
  className?: string;
  cursorLabel?: string;
  note?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export function HighlightText({
  children,
  className,
  cursorLabel,
  note,
  onClick,
  type,
}: HighlightTextProps) {
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const isInteractive = Boolean(onClick || note || cursorLabel);

  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    if (note) setIsNoteOpen((current) => !current);
    onClick?.(event);
  };

  const content = (
    <>
      <span className="highlight-text-label">{children}</span>
      {type === "doodle" ? (
        <svg
          aria-hidden="true"
          className="highlight-doodle"
          fill="none"
          viewBox="0 0 48 24"
        >
          <path
            d="M2 14C8 3 18 22 25 9c6-11 17-1 10 8-6 8-22 3-16-8 5-9 23-5 27 4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.7"
          />
        </svg>
      ) : null}
      {type === "iconBadge" ? <span className="highlight-icon-badge-dot" /> : null}
      {note && isNoteOpen ? <span className="highlight-note">{note}</span> : null}
    </>
  );

  if (isInteractive) {
    return (
      <button
        className={cn("highlight-text", className)}
        data-cursor={cursorLabel}
        data-cursor-label={cursorLabel}
        data-highlight-type={type}
        type="button"
        onClick={handleClick}
      >
        {content}
      </button>
    );
  }

  return (
    <span className={cn("highlight-text", className)} data-highlight-type={type}>
      {content}
    </span>
  );
}
