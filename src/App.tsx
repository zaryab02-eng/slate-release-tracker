import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import type { Release, ReleaseDraft } from "./types";
import { useReleases } from "./hooks/useReleases";
import { defaultFilters, filterReleases } from "./lib/releaseUtils";
import Header from "./components/layout/Header";
import SummaryStats from "./components/dashboard/SummaryStats";
import NextReleaseCard from "./components/dashboard/NextReleaseCard";
import ReleaseTimeline from "./components/dashboard/ReleaseTimeline";
import ReleaseFilters from "./components/releases/ReleaseFilters";
import ReleaseList from "./components/releases/ReleaseList";
import ReleaseViewer from "./components/releases/ReleaseViewer";
import ReleaseFormDialog from "./components/releases/ReleaseFormDialog";
import DeleteReleaseDialog from "./components/releases/DeleteReleaseDialog";
import Toast from "./components/ui/Toast";

export default function App() {
  const { releases, save, remove, recovered } = useReleases();
  const [filters, setFilters] = useState(defaultFilters);
  const [viewing, setViewing] = useState<string | null>(null);
  const [editing, setEditing] = useState<Release | "new" | null>(null);
  const [deleting, setDeleting] = useState<Release | null>(null);
  const [toast, setToast] = useState(
    recovered ? "Saved data was invalid, so sample releases were loaded." : "",
  );

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const visible = filterReleases(releases, filters);
  const current = editing && editing !== "new" ? editing : undefined;

  const handleSave = (draft: ReleaseDraft) => {
    const stored = save(draft, current?.id);
    setToast(
      !stored
        ? "Storage is full. This change will be lost on refresh."
        : current
          ? "Changes saved"
          : "Release added",
    );
    setEditing(null);
  };

  const startEdit = (r: Release) => {
    setViewing(null);
    setEditing(r);
  };

  const startDelete = (r: Release) => {
    setViewing(null);
    setDeleting(r);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-8">
        <Header onAdd={() => setEditing("new")} />
        <main>
          <SummaryStats
            releases={releases}
            selected={filters.status}
            onSelect={(status) => setFilters({ ...filters, status })}
          />
          <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_18rem]">
            <NextReleaseCard releases={releases} />
            <ReleaseTimeline releases={releases} />
          </div>
          <div className="mt-10 space-y-5">
            <ReleaseFilters filters={filters} onChange={setFilters} />
            <ReleaseList
              releases={visible}
              onOpen={(r) => setViewing(r.id)}
              onEdit={startEdit}
              onDelete={startDelete}
              onReset={() => setFilters(defaultFilters)}
            />
          </div>
        </main>
      </div>

      {viewing && (
        <ReleaseViewer
          releases={visible}
          id={viewing}
          onChange={setViewing}
          onClose={() => setViewing(null)}
          onEdit={startEdit}
          onDelete={startDelete}
        />
      )}
      {editing && (
        <ReleaseFormDialog
          release={current}
          onClose={() => setEditing(null)}
          onSave={handleSave}
        />
      )}
      {deleting && (
        <DeleteReleaseDialog
          title={deleting.title}
          onClose={() => setDeleting(null)}
          onConfirm={() => {
            remove(deleting.id);
            setDeleting(null);
            setToast("Release deleted");
          }}
        />
      )}
      <Toast message={toast} />
    </MotionConfig>
  );
}
