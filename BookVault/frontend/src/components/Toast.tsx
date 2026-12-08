import React, { createContext, useCallback, useContext, useState } from "react";

type ToastType = "success" | "danger";

interface ToastItem {
  id: number;
  type: ToastType;
  title: string;
  message: string;
}

interface ToastApi {
  success: (title: string, message: string) => void;
  error: (title: string, message: string) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
};

let nextId = 1;

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const show = useCallback(
    (type: ToastType, title: string, message: string) => {
      const id = nextId++;
      setToasts((t) => [...t, { id, type, title, message }]);
      setTimeout(() => dismiss(id), 3500);
    },
    [dismiss]
  );

  const api: ToastApi = {
    success: (title, message) => show("success", title, message),
    error: (title, message) => show("danger", title, message),
  };

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="fixed z-[2000] flex flex-col gap-3 top-20 right-5 w-[min(360px,calc(100vw-40px))]">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`flex items-start gap-3 p-4 bg-white border border-slate-200 border-l-[5px] rounded-xl shadow-xl animate-toast-in ${
              t.type === "success" ? "border-l-green-600" : "border-l-red-600"
            }`}
          >
            <span
              className={`flex items-center justify-center w-8 h-8 text-white rounded-full shrink-0 ${
                t.type === "success" ? "bg-green-600" : "bg-red-600"
              }`}
            >
              {t.type === "success" ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              )}
            </span>
            <div className="flex flex-col flex-1 leading-snug">
              <strong className="text-slate-900">{t.title}</strong>
              <span className="text-sm text-slate-500">{t.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              aria-label="Close"
              className="px-1 text-2xl leading-none text-slate-400 hover:text-slate-700"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
