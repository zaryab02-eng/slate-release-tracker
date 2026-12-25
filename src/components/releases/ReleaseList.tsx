import type { Release } from "../../types";
import EmptyState from "../ui/EmptyState";
import ReleaseCard from "./ReleaseCard";

interface Props {
  releases: Release[];
  onOpen: (r: Release) => void;
  onEdit: (r: Release) => void;
  onDelete: (r: Release) => void;
  onReset: () => void;
}

export default function ReleaseList({ releases, onReset, ...actions }: Props) {
  if (!releases.length) return <EmptyState onReset={onReset} />;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {releases.map((r) => (
        <ReleaseCard key={r.id} release={r} {...actions} />
      ))}
    </div>
  );
}
