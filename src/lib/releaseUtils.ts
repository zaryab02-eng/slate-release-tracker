import type { Release, ReleaseType, Status } from "../types";
import { daysUntil } from "./dates";

export interface Filters {
  query: string;
  type: ReleaseType | "All";
  status: Status | "All";
  view: "All" | "Upcoming" | "Past";
  sort: "asc" | "desc";
}

export const defaultFilters: Filters = {
  query: "",
  type: "All",
  status: "All",
  view: "All",
  sort: "asc",
};

export const isUpcoming = (r: Release) =>
  r.status !== "Released" && daysUntil(r.date) >= 0;

export function filterReleases(list: Release[], f: Filters) {
  const q = f.query.trim().toLowerCase();
  return list
    .filter(
      (r) =>
        r.title.toLowerCase().includes(q) &&
        (f.type === "All" || r.type === f.type) &&
        (f.status === "All" || r.status === f.status) &&
        (f.view === "All" ||
          (f.view === "Upcoming"
            ? daysUntil(r.date) >= 0
            : daysUntil(r.date) < 0)),
    )
    .sort((a, b) =>
      f.sort === "asc"
        ? a.date.localeCompare(b.date)
        : b.date.localeCompare(a.date),
    );
}
