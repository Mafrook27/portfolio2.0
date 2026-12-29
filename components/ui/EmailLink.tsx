import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface EmailLinkProps {
  email: string;
  subject?: string;
  body?: string;
  className?: string;
  'aria-label'?: string;
  children: React.ReactNode;
}

// A mailto link that never fails silently. Some phones and in-app browsers
// (opening the site from LinkedIn, WhatsApp or another app) ignore mailto
// links, so we also copy the address and say so in a small note.
export const EmailLink: React.FC<EmailLinkProps> = ({
  email,
  subject,
  body,
  className,
  'aria-label': ariaLabel,
  children,
}) => {
  const [note, setNote] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString().replace(/\+/g, '%20');
  const href = `mailto:${email}${query ? `?${query}` : ''}`;

  const handleClick = async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      copied = false;
    }
    setNote(
      copied
        ? `Opening your email app. If nothing opens, my address is copied: ${email}`
        : `Opening your email app. If nothing opens, email me at ${email}`,
    );
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setNote(null), 6000);
  };

  return (
    <>
      <a href={href} onClick={handleClick} className={className} aria-label={ariaLabel}>
        {children}
      </a>
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {note && (
              <motion.div
                role="status"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[80] w-[min(92vw,420px)] flex items-start gap-2.5 px-4 py-3 bg-card border border-line rounded-md shadow-xl text-xs text-ink"
              >
                <Check size={14} className="text-olive shrink-0 mt-0.5" />
                <span className="break-words">{note}</span>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
};

export default EmailLink;
