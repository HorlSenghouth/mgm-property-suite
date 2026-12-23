import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ToastContainer = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none">
      {toasts.map(toast => {
        const isSuccess = toast.type === 'success';
        const isInfo = toast.type === 'info';

        return (
          <div
            key={toast.id}
            className="pointer-events-auto bg-[#12181B] border border-[#222E34] p-3.5 px-4 rounded-2xl shadow-2xl flex items-start gap-3 backdrop-blur-md animate-in slide-in-from-bottom-3 duration-200"
          >
            <div className="mt-0.5">
              {isSuccess ? (
                <CheckCircle2 className="w-4 h-4 text-[#00E599]" />
              ) : isInfo ? (
                <Info className="w-4 h-4 text-cyan-400" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber-400" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-white leading-tight">{toast.title}</div>
              {toast.message && (
                <div className="text-[11px] text-gray-400 mt-0.5 leading-snug">{toast.message}</div>
              )}
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="text-gray-500 hover:text-white p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
