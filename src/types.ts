export const TYPES = ["Song", "Short Film"] as const;
export const STATUSES = [
  "Planning",
  "In Production",
  "Ready",
  "Released",
] as const;

export type ReleaseType = (typeof TYPES)[number];
export type Status = (typeof STATUSES)[number];

export interface Release {
  id: string;
  title: string;
  type: ReleaseType;
  date: string; // YYYY-MM-DD
  status: Status;
  notes: string;
  image?: string; // cropped JPEG as a data URL
}

export type ReleaseDraft = Omit<Release, "id">;
