import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Printer, Download } from 'lucide-react';
import { resume } from '../../lib/resume';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Shows the real resume PDF instead of a hand-typed copy, so the site never
// drifts from the latest resume. The file comes from Google Drive when a
// Drive id is configured (see lib/resume.ts), otherwise from /resume.pdf.
type LoadState = 'loading' | 'ready' | 'slow';

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [loadState, setLoadState] = useState<LoadState>('loading');

  // If the viewer hasn't loaded after 8 seconds, say so plainly and point to
  // the buttons that always work.
  useEffect(() => {
    if (!isOpen) return;
    setLoadState('loading');
    const timer = setTimeout(() => setLoadState((s) => (s === 'loading' ? 'slow' : s)), 8000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', duration: 0.5 }}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Resume"
        className="bg-bg-surface rounded-2xl shadow-2xl w-full max-w-4xl h-[92vh] sm:h-[90vh] overflow-hidden flex flex-col relative border border-border-custom"
      >
        {/* Top action bar */}
        <div className="bg-bg-neutral/50 border-b border-border-custom px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#f43f5e]"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#eab308]"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e]"></div>
            <h3 className="font-sans font-semibold text-text-primary text-sm ml-2 flex items-center gap-1.5">
              <FileText size={14} className="text-text-secondary" />
              mafrook-resume.pdf
            </h3>
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto justify-between sm:justify-end">
            <div className="flex items-center gap-1.5">
              <a
                href={resume.viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 text-xs text-text-secondary hover:text-text-primary border border-border-custom hover:border-text-secondary/35 bg-bg-surface rounded-lg transition-all flex items-center gap-1.5 font-medium active:scale-95"
              >
                <Printer size={12} />
                <span>Open</span>
              </a>
              <a
                href={resume.downloadUrl}
                download={resume.source === 'bundled' ? 'Mafrook_Kuthpudeen_Resume.pdf' : undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 text-xs text-white bg-accent hover:bg-accent-hover rounded-lg transition-all flex items-center gap-1.5 font-medium active:scale-95 shadow-sm"
              >
                <Download size={12} className="text-white" />
                <span>Download PDF</span>
              </a>
            </div>
            <button
              onClick={onClose}
              aria-label="Close resume"
              className="p-1 px-2.5 text-text-secondary hover:text-text-primary transition-colors hover:bg-bg-neutral rounded-lg text-sm font-bold active:scale-95 cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        {/* The PDF itself */}
        <div className="flex-1 bg-bg-neutral/40 relative">
          {loadState !== 'ready' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center pointer-events-none">
              {loadState === 'loading' ? (
                <p className="text-xs font-semibold text-text-secondary animate-pulse">Loading resume…</p>
              ) : (
                <>
                  <p className="text-sm font-semibold text-text-primary">The preview is taking a while.</p>
                  <p className="text-xs text-text-secondary max-w-xs">
                    Use <strong>Download PDF</strong> or <strong>Open</strong> above. They always get the latest resume.
                  </p>
                </>
              )}
            </div>
          )}
          <iframe
            src={resume.embedUrl}
            title="Mafrook Kuthpudeen — Resume"
            className="absolute inset-0 w-full h-full border-0"
            onLoad={() => setLoadState('ready')}
            allow="autoplay"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default ResumeModal;
