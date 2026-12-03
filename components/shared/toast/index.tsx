
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiCheck, FiAlertCircle, FiInfo } from "react-icons/fi";

// Bildirişin ekranda qalma müddəti
const DURATION = 2500;

// Bildiriş tipləri
type ToastType = "success" | "error" | "info";

// Custom event adı
const EVENT_NAME = "basket-toast";

// Bildiriş funksiyası
export const showToast = (message: string, link?: string, type: ToastType = "success") => {
  window.dispatchEvent(
    new CustomEvent(EVENT_NAME, {
      detail: { message, link, type },
    }),
  );
};

const BasketToastComponent = () => {
  // Bildiriş məlumatlarını saxlayır
  const [toast, setToast] = useState<{
    message: string;
    link?: string;
    type: ToastType;
  } | null>(null);

  // Bildiriş event-ini dinləyir
  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{
        message: string;
        link?: string;
        type: ToastType;
      }>;

      setToast(customEvent.detail);
    };

    window.addEventListener(EVENT_NAME, handler);

    return () => window.removeEventListener(EVENT_NAME, handler);
  }, []);

  // Bildirişi müəyyən müddətdən sonra bağlayır
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(null), DURATION);

    return () => clearTimeout(timer);
  }, [toast]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-25 right-5 z-9999 flex items-center gap-3 rounded-xl border border-(--line-color) bg-white px-5 py-4 shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-300"
    >
      {/* Bildiriş ikonu */}
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-full ${
          toast.type === "success"
            ? "bg-green-100 text-green-600"
            : toast.type === "error"
              ? "bg-red-100 text-red-600"
              : "bg-blue-100 text-blue-600"
        }`}
      >
        {toast.type === "success" ? (
          <FiCheck size={20} />
        ) : toast.type === "error" ? (
          <FiAlertCircle size={20} />
        ) : (
          <FiInfo size={20} />
        )}
      </div>

      {/* Bildiriş mətni */}
      <p className="text-sm font-semibold text-gray-500">
        {toast.message}
      </p>
      {toast.link && (
        <Link
          href={toast.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-blue-500 hover:text-blue-700"
        >
          Link
        </Link>
      )}
    </div>
  );
};

export default BasketToastComponent;
