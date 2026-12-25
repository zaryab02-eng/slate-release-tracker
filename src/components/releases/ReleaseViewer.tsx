import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Pencil, Trash2, X } from "lucide-react";
import type { Release } from "../../types";
import { daysUntil, formatDate } from "../../lib/dates";
import StatusBadge from "../ui/StatusBadge";
import CoverArt from "./CoverArt";

interface Props {
  releases: Release[];
  id: string;
  onChange: (id: string) => void;
  onClose: () => void;
  onEdit: (r: Release) => void;
  onDelete: (r: Release) => void;
}

export default function ReleaseViewer({
  releases,
  id,
  onChange,
  onClose,
  onEdit,
  onDelete,
}: Props) {
  const index = releases.findIndex((r) => r.id === id);
  const release = releases[index];
  if (!release) return null;

  const go = (step: number) =>
    onChange(releases[(index + step + releases.length) % releases.length].id);
  const d = daysUntil(release.date);
  const when =
    d === 0
      ? "Today"
      : `${Math.abs(d)} ${Math.abs(d) === 1 ? "day" : "days"} ${d > 0 ? "to go" : "ago"}`;

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay backdrop-blur-md" />
        <Dialog.Content
          aria-describedby={undefined}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(-1);
            if (e.key === "ArrowRight") go(1);
          }}
          className="fixed top-1/2 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
            className="grid max-h-[90dvh] overflow-y-auto rounded-3xl border border-line bg-surface shadow-2xl shadow-black md:grid-cols-[1.25fr_1fr]"
          >
            <motion.div
              key={release.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) =>
                Math.abs(info.offset.x) > 60 && go(info.offset.x < 0 ? 1 : -1)
              }
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-4/3 w-full self-center"
            >
              <CoverArt
                release={release}
                className="pointer-events-none size-full"
              />
            </motion.div>

            <div className="flex flex-col p-6">
              <div className="flex items-center justify-between">
                <StatusBadge status={release.status} />
                <Dialog.Close className="icon-btn" aria-label="Close">
                  <X size={20} />
                </Dialog.Close>
              </div>
              <Dialog.Title className="mt-4 font-display text-4xl leading-tight break-words">
                {release.title}
              </Dialog.Title>
              <p className="mt-2 text-muted">
                {release.type}, {formatDate(release.date)}
              </p>
              <p className="mt-4 font-display text-2xl text-accent">{when}</p>
              <p className="mt-4 break-words text-paper/80">
                {release.notes || "No notes yet."}
              </p>

              <div className="mt-auto pt-8">
                <div className="flex gap-2">
                  <button
                    className="btn btn-primary"
                    onClick={() => onEdit(release)}
                  >
                    <Pencil size={16} /> Edit
                  </button>
                  <button className="btn" onClick={() => onDelete(release)}>
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                  <button
                    className="icon-btn"
                    aria-label="Previous release"
                    onClick={() => go(-1)}
                  >
                    <ChevronLeft />
                  </button>
                  <span className="text-sm text-muted">
                    {index + 1} of {releases.length}
                  </span>
                  <button
                    className="icon-btn"
                    aria-label="Next release"
                    onClick={() => go(1)}
                  >
                    <ChevronRight />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
