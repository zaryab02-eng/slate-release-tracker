import { useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { STATUSES, TYPES, type Release, type ReleaseDraft } from "../../types";
import { isValidDate } from "../../lib/dates";
import CoverArt from "./CoverArt";
import ImageCropper from "./ImageCropper";

interface Props {
  release?: Release;
  onClose: () => void;
  onSave: (draft: ReleaseDraft) => void;
}

export default function ReleaseFormDialog({ release, onClose, onSave }: Props) {
  const [draft, setDraft] = useState<ReleaseDraft>(
    release ?? {
      title: "",
      type: "Song",
      date: "",
      status: "Planning",
      notes: "",
    },
  );
  const [errors, setErrors] = useState({ title: "", date: "" });
  const [cropping, setCropping] = useState<string | null>(null);
  const set = (patch: Partial<ReleaseDraft>) =>
    setDraft((d) => ({ ...d, ...patch }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next = {
      title: draft.title.trim() ? "" : "Enter a title.",
      date: isValidDate(draft.date) ? "" : "Choose a release date.",
    };
    setErrors(next);
    if (next.title || next.date) return;
    onSave({ ...draft, title: draft.title.trim(), notes: draft.notes.trim() });
  };

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content
          className="modal"
          aria-describedby={undefined}
          onInteractOutside={(e) => cropping && e.preventDefault()}
          onEscapeKeyDown={(e) => {
            if (!cropping) return;
            e.preventDefault();
            setCropping(null);
          }}
        >
          <Dialog.Title className="font-display text-2xl">
            {cropping
              ? "Adjust picture"
              : release
                ? "Edit release"
                : "New release"}
          </Dialog.Title>

          {cropping ? (
            <ImageCropper
              src={cropping}
              onCancel={() => setCropping(null)}
              onApply={(image) => {
                set({ image });
                setCropping(null);
              }}
            />
          ) : (
            <form onSubmit={submit} noValidate className="mt-5 space-y-4">
              <div className="flex items-center gap-4">
                <CoverArt
                  release={{ ...draft, id: "" }}
                  className="aspect-4/3 w-28 shrink-0 rounded-lg"
                />
                <div className="flex flex-wrap gap-2">
                  <label className="btn cursor-pointer focus-within:outline-2 focus-within:outline-accent">
                    {draft.image ? "Change picture" : "Add picture"}
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setCropping(URL.createObjectURL(file));
                        e.target.value = "";
                      }}
                    />
                  </label>
                  {draft.image && (
                    <>
                      <button
                        type="button"
                        className="btn"
                        onClick={() => setCropping(draft.image ?? null)}
                      >
                        Adjust
                      </button>
                      <button
                        type="button"
                        className="btn"
                        onClick={() => set({ image: undefined })}
                      >
                        Remove
                      </button>
                    </>
                  )}
                </div>
              </div>
              <label className="block text-sm">
                Title
                <input
                  className="field mt-1"
                  maxLength={80}
                  value={draft.title}
                  aria-invalid={!!errors.title}
                  onChange={(e) => set({ title: e.target.value })}
                />
                {errors.title && (
                  <span role="alert" className="text-red-300">
                    {errors.title}
                  </span>
                )}
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  Type
                  <select
                    className="field mt-1"
                    value={draft.type}
                    onChange={(e) =>
                      set({ type: e.target.value as ReleaseDraft["type"] })
                    }
                  >
                    {TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm">
                  Status
                  <select
                    className="field mt-1"
                    value={draft.status}
                    onChange={(e) =>
                      set({ status: e.target.value as ReleaseDraft["status"] })
                    }
                  >
                    {STATUSES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="block text-sm">
                Release date
                <input
                  type="date"
                  className="field mt-1"
                  value={draft.date}
                  aria-invalid={!!errors.date}
                  onChange={(e) => set({ date: e.target.value })}
                />
                {errors.date && (
                  <span role="alert" className="text-red-300">
                    {errors.date}
                  </span>
                )}
              </label>
              <label className="block text-sm">
                Notes (optional)
                <textarea
                  className="field mt-1"
                  rows={3}
                  maxLength={240}
                  value={draft.notes}
                  onChange={(e) => set({ notes: e.target.value })}
                />
              </label>
              <div className="flex justify-end gap-2">
                <button type="button" className="btn" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {release ? "Save changes" : "Add release"}
                </button>
              </div>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
