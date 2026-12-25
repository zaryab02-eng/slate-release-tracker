import type { Status } from "../../types";
import { tone } from "./statusColors";

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-paper whitespace-nowrap">
      <span className={`size-1.5 rounded-full ${tone[status]}`} />
      {status}
    </span>
  );
}
