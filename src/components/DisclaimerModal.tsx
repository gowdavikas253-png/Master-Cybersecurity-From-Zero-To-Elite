import { DISCLAIMER_PARAGRAPHS, DISCLAIMER_TITLE } from '../data/disclaimer';

interface DisclaimerModalProps {
  open: boolean;
  onAcknowledge: () => void;
  onClose?: () => void;
  requireAcknowledge?: boolean;
}

export function DisclaimerModal({
  open,
  onAcknowledge,
  onClose,
  requireAcknowledge = false,
}: DisclaimerModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface-container-lowest/90 px-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-modal-title"
      onClick={() => {
        if (!requireAcknowledge && onClose) onClose();
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl border border-tertiary-container/45 bg-surface-container-low p-6 shadow-[0_0_50px_rgba(241,209,255,0.16)] sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant/20 pb-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="material-symbols-outlined select-none text-[26px] text-tertiary-container"
            >
              gavel
            </span>
            <div>
              <div className="font-label-xs text-label-xs text-tertiary-container uppercase">
                SIMULATION NOTICE // READ BEFORE CONTINUING
              </div>
              <h2
                id="disclaimer-modal-title"
                className="mt-1 font-headline-sm text-headline-sm text-on-surface"
              >
                {DISCLAIMER_TITLE}
              </h2>
            </div>
          </div>

          {!requireAcknowledge && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close disclaimer"
              className="rounded-lg p-1 text-on-surface-variant hover:text-on-surface"
            >
              <span aria-hidden="true" className="material-symbols-outlined select-none">
                close
              </span>
            </button>
          )}
        </div>

        <div className="mt-4 space-y-2.5 rounded-xl border border-outline-variant/25 bg-surface-container-lowest p-4 font-body-sm text-body-sm text-on-surface-variant">
          {DISCLAIMER_PARAGRAPHS.map((paragraph, idx) => (
            <p key={idx} className={idx === 1 ? 'font-medium text-on-surface' : undefined}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          {!requireAcknowledge && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-outline-variant/40 px-4 py-2.5 font-label-xs text-label-xs text-on-surface-variant uppercase hover:text-on-surface"
            >
              Close
            </button>
          )}
          <button
            type="button"
            onClick={onAcknowledge}
            className="rounded-lg bg-primary-container px-5 py-2.5 font-label-xs text-label-xs font-bold text-on-primary-fixed uppercase hover:bg-primary-fixed"
          >
            {requireAcknowledge ? 'I Understand — View Demo & Real Labs' : 'Acknowledge'}
          </button>
        </div>
      </div>
    </div>
  );
}
