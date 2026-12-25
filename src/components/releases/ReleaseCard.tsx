import { motion } from "motion/react";
import { Maximize2, Pencil, Trash2 } from "lucide-react";
import { STATUSES, type Release } from "../../types";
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
  const step = STATUSES.indexOf(release.status);

  return (
    <motion.article
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-muted"
    >
      <button
        className="relative aspect-4/3 overflow-hidden"
        aria-label={`View ${release.title}`}
        onClick={() => onOpen(release)}
      >
        <CoverArt
          release={release}
          className="size-full transition duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-ink/80">
          <Maximize2 size={15} />
        </span>
      </button>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl leading-tight break-words">
          {release.title}
        </h3>
        <p className="mt-1 text-sm text-muted">
          {release.type}, {formatDate(release.date)}
        </p>
        {release.notes && (
          <p className="mt-3 text-sm break-words text-muted">{release.notes}</p>
        )}
        <div className="mt-auto pt-5">
          <div className="flex gap-1" aria-hidden="true">
            {STATUSES.map((s, i) => (
              <span
                key={s}
                className={`h-1 flex-1 rounded-full ${i <= step ? "bg-accent" : "bg-line"}`}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={release.status} />
              {overdue && <span className="text-sm text-red-300">Overdue</span>}
            </div>
            <div className="flex">
              <button
                className="icon-btn"
                aria-label={`Edit ${release.title}`}
                onClick={() => onEdit(release)}
              >
                <Pencil size={17} />
              </button>
              <button
                className="icon-btn"
                aria-label={`Delete ${release.title}`}
                onClick={() => onDelete(release)}
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
