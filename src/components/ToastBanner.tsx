export interface ToastState {
  id: number;
  message: string;
  variant?: 'cyan' | 'emerald' | 'error';
}

interface ToastBannerProps {
  toast: ToastState | null;
  onDismiss: () => void;
}

export function ToastBanner({ toast, onDismiss }: ToastBannerProps) {
  if (!toast) return null;

  const variantClasses =
    toast.variant === 'error'
      ? 'border-error/40 bg-error-container/90 text-on-error-container shadow-[0_0_25px_rgba(255,180,171,0.2)]'
      : toast.variant === 'emerald'
        ? 'border-secondary-container/40 bg-surface-container-high/95 text-secondary-fixed shadow-[0_0_25px_rgba(22,255,158,0.2)]'
        : 'border-primary-container/40 bg-surface-container-high/95 text-primary shadow-[0_0_25px_rgba(0,243,255,0.2)]';

  const iconName =
    toast.variant === 'error' ? 'warning' : toast.variant === 'emerald' ? 'verified' : 'bolt';

  return (
    <div className="fixed right-4 bottom-5 z-50 max-w-md sm:right-6 sm:bottom-6">
      <div
        className={`flex items-center gap-3 rounded-lg border px-4 py-3 backdrop-blur-xl transition-all ${variantClasses}`}
      >
        <span aria-hidden="true" className="material-symbols-outlined select-none shrink-0 text-[18px]">{iconName}</span>
        <span className="font-label-md text-label-md tracking-normal">{toast.message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="ml-1 rounded p-0.5 text-on-surface-variant transition-colors hover:text-on-surface"
        >
          <span aria-hidden="true" className="material-symbols-outlined select-none text-[16px]">close</span>
        </button>
      </div>
    </div>
  );
}
