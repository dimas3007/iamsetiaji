import { cn } from "@/lib/utils";

interface EditorialStatementProps {
  children: React.ReactNode;
  className?: string;
}

interface EditorialFocusTextProps {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "h2";
}

interface EditorialEmphasisProps {
  children: React.ReactNode;
  note?: string;
  variant?: "strong" | "italic" | "muted" | "underline";
}

export function EditorialStatement({ children, className }: EditorialStatementProps) {
  return (
    <p
      className={cn(
        "philosophy-statement max-w-5xl text-[clamp(2.25rem,6.4vw,7rem)] font-light leading-[0.98] tracking-tight text-stone-950",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function EditorialFocusText({
  children,
  className,
  as = "p",
}: EditorialFocusTextProps) {
  const Component = as;

  return (
    <Component className={cn("story-focus editorial-focus-text", className)}>
      {children}
    </Component>
  );
}

export function EditorialEmphasis({
  children,
  note,
  variant = "strong",
}: EditorialEmphasisProps) {
  return (
    <span
      className={cn(
        "philosophy-emphasis editorial-keyword",
        variant === "strong" && "font-semibold",
        variant === "italic" && "font-serif italic",
        variant === "muted" && "text-stone-950/48",
        variant === "underline" && "font-medium",
      )}
      data-note={note}
    >
      {children}
    </span>
  );
}
