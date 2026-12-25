import type { Status } from "../../types";

const tone: Record<Status, string> = {
  Planning: "bg-muted",
  "In Production": "bg-accent",
  Ready: "bg-sky-300",
  Released: "bg-emerald-300",
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-paper">
      <span className={`size-2 rounded-full ${tone[status]}`} />
      {status}
    </span>
  );
}
