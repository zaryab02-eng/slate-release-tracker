import { useEffect, useState } from "react";
import type { Release, ReleaseDraft } from "../types";
import { loadReleases, saveReleases } from "../lib/storage";

export function useReleases() {
  const [initial] = useState(loadReleases);
  const [releases, setReleases] = useState(initial.releases);

  useEffect(() => {
    saveReleases(initial.releases);
  }, [initial]);

  // Returns false if the browser could not store the change.
  const commit = (next: Release[]) => {
    setReleases(next);
    return saveReleases(next);
  };

  const save = (draft: ReleaseDraft, id?: string) =>
    commit(
      id
        ? releases.map((r) => (r.id === id ? { ...draft, id } : r))
        : [
            ...releases,
            {
              ...draft,
              id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
            },
          ],
    );

  const remove = (id: string) => commit(releases.filter((r) => r.id !== id));

  return { releases, save, remove, recovered: initial.recovered };
}
