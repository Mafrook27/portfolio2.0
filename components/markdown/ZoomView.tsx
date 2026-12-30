import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ZoomViewProps {
  label: string;
  onClose: () => void;
  children: React.ReactNode;
}

// Full-screen view for a big diagram or picture. It scrolls inside itself, so
// the page never has to scroll sideways.
export const ZoomView: React.FC<ZoomViewProps> = ({ label, onClose, children }) => {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[90] flex flex-col justify-center bg-ink/40 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative mx-auto flex max-h-full w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-line bg-card shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2">
          <p className="truncate text-[10px] font-mono font-bold uppercase tracking-widest text-ink-soft/70">
            {label}
          </p>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-paper-2 hover:text-clay"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>
        <div className="overflow-auto overscroll-contain p-4" dir="ltr">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default ZoomView;
