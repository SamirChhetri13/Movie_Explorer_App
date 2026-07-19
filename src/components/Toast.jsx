import { useEffect } from "react";

function Toast({ message, type = "success", onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const bgClass =
    type === "success"
      ? "bg-emerald-950/95 border border-emerald-500/30 text-emerald-300"
      : type === "info"
      ? "bg-sky-950/95 border border-sky-500/30 text-sky-300"
      : "bg-red-950/95 border border-red-500/30 text-red-300";

  return (
    <div
      role="alert"
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl backdrop-blur-md animate-fade-in ${bgClass}`}
    >
      <span className="text-sm font-semibold tracking-wide">{message}</span>
      <button
        onClick={onClose}
        className="text-current opacity-70 hover:opacity-100 transition-opacity p-0.5 text-xs font-bold leading-none cursor-pointer"
        aria-label="Close notification"
      >
        ✕
      </button>
    </div>
  );
}

export default Toast;
