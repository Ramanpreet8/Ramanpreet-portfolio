import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { CertificationItem } from '../types/portfolio';

interface CertModalProps {
  certification: CertificationItem | null;
  onClose: () => void;
}

export function CertModal({ certification, onClose }: CertModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!certification) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus?.();
    };
  }, [certification, onClose]);

  if (!certification) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
          <div>
            <span className="mb-1 inline-block rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
              Verified Credential Proof
            </span>
            <h3 id="cert-modal-title" className="text-base font-bold text-text sm:text-lg">
              {certification.modalTitle}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={certification.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface-elevated px-3 py-2 text-xs font-semibold text-text transition hover:border-accent hover:text-accent"
            >
              <span>Open Full PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="rounded-xl border border-border bg-surface-elevated p-2 text-muted transition hover:border-accent hover:text-text"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-bg">
          <iframe
            src={certification.pdfPath}
            title={certification.modalTitle}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
