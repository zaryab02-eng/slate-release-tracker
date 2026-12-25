import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import type { Release, ReleaseDraft } from "./types";
import { useReleases } from "./hooks/useReleases";
import { defaultFilters, filterReleases } from "./lib/releaseUtils";
import Header from "./components/layout/Header";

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
  const [fromSchedule, setFromSchedule] = useState(false);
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
  const openScheduled = (release: Release) => {
    setFromSchedule(true);
    setViewing(release.id);
  };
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
      <div className="mx-auto max-w-[1250px] px-4 pb-20 sm:px-8">
        <Header onAdd={() => setEditing("new")} />
        <main>
          <div className="grid gap-2 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-5 lg:grid-cols-[minmax(0,1fr)_21rem]">
            <NextReleaseCard releases={releases} onOpen={openScheduled} />
            <ReleaseTimeline releases={releases} onOpen={openScheduled} />
          </div>
          <div className="mt-3 md:mt-5">
            <ReleaseFilters
              filters={filters}
              onChange={setFilters}
              releases={releases}
            />
            <ReleaseList
              releases={visible}
              onOpen={(r) => {
                setFromSchedule(false);
                setViewing(r.id);
              }}
              onEdit={startEdit}
              onDelete={startDelete}
              onReset={() => setFilters(defaultFilters)}
            />
          </div>
        </main>
      </div>

      {viewing && (
        <ReleaseViewer
          releases={
            fromSchedule ? filterReleases(releases, defaultFilters) : visible
          }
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
            const stored = remove(deleting.id);
            setDeleting(null);
            setToast(
              stored
                ? "Release deleted"
                : "Couldn’t save the deletion. The release may return on refresh.",
            );
          }}
        />
      )}
      <Toast message={toast} />
    </MotionConfig>
  );
}
