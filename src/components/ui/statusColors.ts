import type { Status } from "../../types";

export const tone: Record<Status, string> = {
  Planning: "bg-muted",
  "In Production": "bg-accent",
  Ready: "bg-sky-300",
  Released: "bg-emerald-300",
};
