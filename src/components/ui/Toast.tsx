import { AnimatePresence, motion } from "motion/react";

export default function Toast({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
    >
      <AnimatePresence>
        {message && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-md bg-paper px-4 py-3 text-sm font-medium text-ink"
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
