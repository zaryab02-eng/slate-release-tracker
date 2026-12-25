import { STATUSES, TYPES, type Release } from "../types";
import { seedReleases } from "../data/seedReleases";
import { isValidDate } from "./dates";

const KEY = "slate.releases.v1";

const isRelease = (x: unknown): x is Release => {
  if (!x || typeof x !== "object") return false;
  const r = x as Release;
  return (
    typeof r.id === "string" &&
    typeof r.title === "string" &&
    typeof r.notes === "string" &&
    typeof r.date === "string" &&
    isValidDate(r.date) &&
    TYPES.includes(r.type) &&
    STATUSES.includes(r.status)
  );
};

export function loadReleases(): { releases: Release[]; recovered: boolean } {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) return { releases: seedReleases(), recovered: false };
    const data: unknown = JSON.parse(raw);
    if (Array.isArray(data) && data.every(isRelease))
      return { releases: data, recovered: false };
  } catch {
    // fall through to sample data
  }
  return { releases: seedReleases(), recovered: true };
}

export function saveReleases(releases: Release[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(releases));
    return true;
  } catch {
    return false;
  }
}
