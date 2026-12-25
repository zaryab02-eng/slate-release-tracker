export default function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="border border-dashed border-line px-6 py-16 text-center">
      <p className="font-display text-2xl">No releases match</p>
      <p className="mt-2 text-muted">
        Clear the filters, or add a new release.
      </p>
      <button className="btn mt-6" onClick={onReset}>
        Clear filters
      </button>
    </div>
  );
}
