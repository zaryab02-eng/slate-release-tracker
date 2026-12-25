import { motion } from "motion/react";
import { Disc3, Film, Pencil, Trash2 } from "lucide-react";
import { type Release } from "../../types";
import { daysUntil, formatDate } from "../../lib/dates";
import StatusBadge from "../ui/StatusBadge";
import CoverArt from "./CoverArt";

interface Props {
  release: Release;
  onOpen: (r: Release) => void;
  onEdit: (r: Release) => void;
  onDelete: (r: Release) => void;
}

export default function ReleaseCard({
  release,
  onOpen,
  onEdit,
  onDelete,
}: Props) {
  const overdue = release.status !== "Released" && daysUntil(release.date) < 0;
  const Icon = release.type === "Song" ? Disc3 : Film;
  return (
    <motion.article
      layout="position"
      transition={{ duration: 0.24 }}
      className="release-row flex items-center transition-colors hover:bg-surface"
    >
      <button
        className="group flex min-w-0 flex-1 items-center gap-3 py-3 text-left sm:gap-5"
        aria-label={`View ${release.title}`}
        onClick={() => onOpen(release)}
      >
        <span className="size-11 sm:size-14 rounded-lg overflow-hidden shrink-0">
          <CoverArt
            release={release}
            className="size-full transition-transform duration-500 group-hover:scale-110"
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium tracking-tight sm:text-lg group-hover:text-accent">
            {release.title}
          </span>
          <span className="hidden sm:block truncate text-sm text-muted">
            {release.notes}
          </span>
          <span className="flex sm:hidden items-center gap-1.5 text-xs text-muted">
            <Icon size={13} aria-label={release.type} />
            {formatDate(release.date)}
          </span>
        </span>
        <span className="hidden sm:flex w-[15%] items-center gap-2 text-sm text-muted">
          <Icon size={16} className="shrink-0" />
          {release.type}
        </span>
        <time
          dateTime={release.date}
          className="hidden sm:block w-[19%] text-sm tabular-nums"
        >
          {formatDate(release.date)}
        </time>
        <span className="flex flex-col items-end sm:items-start sm:w-32">
          <StatusBadge status={release.status} />
          {overdue && <span className="text-xs text-red-300">Overdue</span>}
        </span>
      </button>
      <div className="hidden sm:flex">
        <button
          className="icon-btn"
          aria-label={`Edit ${release.title}`}
          onClick={() => onEdit(release)}
        >
          <Pencil size={16} />
        </button>
        <button
          className="icon-btn hover:text-red-300"
          aria-label={`Delete ${release.title}`}
          onClick={() => onDelete(release)}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </motion.article>
  );
}
