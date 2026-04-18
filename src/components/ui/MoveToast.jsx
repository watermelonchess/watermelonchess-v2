/**
 * MoveToast.jsx
 *
 * Brief error/alert message that auto-dismisses.
 * Replaces the MUI Snackbar.
 */

import { useEffect } from 'react';

export default function MoveToast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onDismiss, 2500);
    return () => clearTimeout(t);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div
      key={toast.key}
      className="
        fixed bottom-6 right-6 z-50
        flex items-center gap-3
        px-5 py-3 rounded-xl
        bg-amber-900/95 border border-amber-600/60
        text-amber-200 text-sm font-semibold
        shadow-2xl backdrop-blur-sm
        animate-slide-up
      "
    >
      <span className="text-amber-400 text-base">⚠</span>
      {toast.message}
    </div>
  );
}
