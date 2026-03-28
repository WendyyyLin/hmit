import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export interface Toast { id: number; message: string }
export let toastId = 0;
export const nextToastId = () => ++toastId;

export function ToastContainer({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: number) => void }) {
  return (
    <div className="fixed bottom-8 left-8 z-[100] flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map(t => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg shadow-lg flex items-start gap-3 min-w-[300px] max-w-md backdrop-blur-md"
          >
            <span className="text-sm flex-1 leading-relaxed">{t.message}</span>
            <button onClick={() => onDismiss(t.id)} className="text-red-400/50 hover:text-red-400 transition-colors shrink-0 mt-0.5">
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
