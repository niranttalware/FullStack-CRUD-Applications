import React from "react";

interface Props {
  open: boolean;
  variant?: "danger" | "primary";
  title: string;
  children: React.ReactNode;
  confirmText: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmModal = ({
  open,
  variant = "primary",
  title,
  children,
  confirmText,
  onConfirm,
  onCancel,
}: Props) => {
  if (!open) return null;
  const danger = variant === "danger";
  return (
    <div
      className="fixed inset-0 z-[1500] grid p-4 place-items-center bg-slate-900/55 backdrop-blur-sm animate-fade-in"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] px-7 pt-8 pb-7 text-center bg-white shadow-2xl rounded-2xl animate-pop-in"
      >
        <div
          className={`grid w-[60px] h-[60px] mx-auto mb-4 rounded-full place-items-center ${
            danger ? "text-red-600 bg-red-100" : "text-indigo-600 bg-indigo-100"
          }`}
        >
          {danger ? (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
            </svg>
          )}
        </div>
        <h4 className="mb-2 text-lg font-bold text-slate-900">{title}</h4>
        <p className="mb-6 text-slate-500">{children}</p>
        <div className="flex justify-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 text-sm font-semibold rounded-lg text-slate-700 bg-slate-100 hover:bg-slate-200"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-5 py-2.5 text-sm font-semibold text-white rounded-lg ${
              danger ? "bg-red-600 hover:bg-red-700" : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
