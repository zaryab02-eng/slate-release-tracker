import type { Release, ReleaseType, Status } from "../types";
import { toISO } from "../lib/dates";

// Dates are relative to today so the demo always has past and upcoming work.
const item = (
  id: string,
  title: string,
  type: ReleaseType,
  offset: number,
  status: Status,
  notes: string,
): Release => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return { id, title, type, date: toISO(d), status, notes };
};

export const seedReleases = (): Release[] => [
  item(
    "s1",
    "Paper Lanterns",
    "Song",
    -48,
    "Released",
    "Acoustic single with lyric visual.",
  ),
  item(
    "s2",
    "The Last Ferry",
    "Short Film",
    -12,
    "Released",
    "9-minute drama. Festival cut archived.",
  ),
  item(
    "s3",
    "Glass Monsoon",
    "Song",
    11,
    "Ready",
    "Master approved. Artwork locked.",
  ),
  item(
    "s4",
    "Orbit of Small Things",
    "Short Film",
    34,
    "In Production",
    "Colour grade and sound mix pending.",
  ),
  item(
    "s5",
    "Night Shift Radio",
    "Song",
    57,
    "In Production",
    "Waiting on final vocal take.",
  ),
  item(
    "s6",
    "Salt and Static",
    "Short Film",
    96,
    "Planning",
    "Storyboard in review.",
  ),
];
