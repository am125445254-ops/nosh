interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:bottom-6 sm:left-6 z-50 px-5 sm:px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-sm sm:text-label-lg text-center sm:text-right shadow-lg transition-opacity duration-state-change"
    >
      {message}
    </div>
  );
}
