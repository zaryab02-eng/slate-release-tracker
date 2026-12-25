import { Clapperboard, Plus } from "lucide-react";

export default function Header({ onAdd }: { onAdd: () => void }) {
  return (
    <header className="flex items-center justify-between gap-3 pt-6">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-accent text-ink">
          <Clapperboard size={22} />
        </span>
        <div>
          <h1 className="font-display text-3xl leading-none">Slate</h1>
          <p className="mt-1 hidden text-sm text-muted sm:block">
            Release tracker for a fictional studio
          </p>
        </div>
      </div>
      <button className="btn btn-primary" onClick={onAdd}>
        <Plus size={18} /> New release
      </button>
    </header>
  );
}
