import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useResume } from '../context/ResumeContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useResume();

  return (
    <div
      id="toast-container"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none max-w-md w-full"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const getIcon = () => {
            switch (toast.type) {
              case 'success':
                return <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
              case 'warning':
                return <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />;
              case 'error':
                return <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />;
              default:
                return <Info className="w-5 h-5 text-neutral-300 shrink-0" />;
            }
          };

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto bg-neutral-900 border border-neutral-800 text-white rounded-lg p-4 shadow-2xl flex items-start justify-between gap-3 backdrop-blur-md"
            >
              <div className="flex items-start gap-3">
                {getIcon()}
                <div className="text-sm">
                  <div className="font-semibold text-neutral-100">{toast.title}</div>
                  {toast.description && (
                    <div className="text-neutral-400 text-xs mt-0.5 leading-relaxed">
                      {toast.description}
                    </div>
                  )}
                </div>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-neutral-500 hover:text-white transition-colors p-1"
                aria-label="Close notification"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
