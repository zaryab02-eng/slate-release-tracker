import { useState } from "react";
import { Plus } from "lucide-react";
export default function Header({ onAdd }: { onAdd: () => void }) {
  const [today] = useState(() => new Date());
  return (
    <header className="flex items-center justify-between py-5 md:py-7">
      <div className="flex items-center gap-3">
        <svg
          aria-hidden="true"
          width="34"
          height="30"
          viewBox="0 0 34 30"
          fill="currentColor"
          className="text-accent"
        >
          <path d="M0 27 10 3h6L6 27zm9 0L19 3h6L15 27zm9 0L28 3h6L24 27z" />
        </svg>
        <h1 className="font-display text-4xl tracking-tight pt-1 leading-none">
          Slate
        </h1>
        <span className="hidden sm:block ml-2 pl-5 border-l border-line text-sm text-muted">
          Release tracker
        </span>
      </div>
      <div className="flex items-center gap-6">
        <span className="hidden md:block text-sm text-muted">
          {today.toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
        <button className="btn btn-primary" onClick={onAdd}>
          <Plus size={17} />
          New release
        </button>
      </div>
    </header>
  );
}
