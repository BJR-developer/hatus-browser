"use client";

import { useEffect } from "react";

interface ToastProps {
  message: string;
  type: "success" | "info" | "error" | "warning";
  onClose: () => void;
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const getStyles = () => {
    switch (type) {
      case "success":
        return {
          bg: "bg-tertiary-container border-tertiary-fixed-dim text-on-tertiary-container",
          icon: "check_circle",
          iconColor: "text-[#166534]",
        };
      case "error":
        return {
          bg: "bg-error-container border-error/20 text-on-error-container",
          icon: "error",
          iconColor: "text-error",
        };
      case "warning":
        return {
          bg: "bg-[#fef3c7] border-[#f59e0b]/30 text-[#b45309]",
          icon: "warning",
          iconColor: "text-[#b45309]",
        };
      case "info":
      default:
        return {
          bg: "bg-secondary-container border-outline-variant text-on-secondary-container",
          icon: "info",
          iconColor: "text-primary",
        };
    }
  };

  const styles = getStyles();

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up max-w-sm pointer-events-auto">
      <div
        className={`flex items-center gap-3 px-5 py-4 border rounded-xl shadow-lg backdrop-blur-md ${styles.bg}`}
      >
        <span className={`material-symbols-outlined shrink-0 ${styles.iconColor}`}>
          {styles.icon}
        </span>
        <p className="font-body text-sm font-semibold flex-1 leading-snug">
          {message}
        </p>
        <button
          onClick={onClose}
          className="text-on-surface-variant hover:text-on-surface hover:bg-surface-container/35 p-1 rounded transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]">close</span>
        </button>
      </div>
    </div>
  );
}

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onCancel}
        className="absolute inset-0 bg-[#201b14]/40 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Dialog Frame */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-xl w-full max-w-md p-6 relative z-10 animate-scale-in">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-error-container/20 flex items-center justify-center shrink-0 text-error">
            <span className="material-symbols-outlined">delete_forever</span>
          </div>
          <div className="flex-1">
            <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">
              {title}
            </h3>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6 border-t border-outline-variant/20 pt-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-xl font-button text-xs font-semibold text-secondary hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-xl bg-error text-on-error hover:bg-error/95 font-button text-xs font-semibold transition-colors shadow-sm cursor-pointer"
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}
