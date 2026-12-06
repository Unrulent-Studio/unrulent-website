import { statusLabel, type ProjectStatus } from "@/lib/projects";

export function StatusStamp({
  status,
  className = "",
  onDark = false,
}: {
  status: ProjectStatus;
  className?: string;
  /** Use on dark backgrounds (the paper version disappears there). */
  onDark?: boolean;
}) {
  const live = status === "live";
  return (
    <span
      className={`poster inline-block rotate-12 rounded-md border-4 px-2 py-0.5 text-lg tracking-widest ${
        live
          ? "border-[#0f8a3c] bg-chalk/85 text-[#0f8a3c]"
          : onDark
            ? "border-chalk/80 bg-ink/60 text-chalk/90"
            : "border-ink/80 text-ink/80 mix-blend-multiply"
      } ${className}`}
    >
      {statusLabel[status]}
    </span>
  );
}
