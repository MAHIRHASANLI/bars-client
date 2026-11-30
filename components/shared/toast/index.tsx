"use client";

import { useEffect, useState } from "react";
import { FiCheck } from "react-icons/fi";

// Bildirişin ekranda qalma müddəti (2 saniyə)
const DURATION = 2500;

// Bildiriş üçün istifadə olunan custom event adı
const EVENT_NAME = "basket-toast";

// Kənardan çağırılan funksiya: bildiriş mətni və link qəbul edir
export const showToast = (message: string, link?: string) => {
  window.dispatchEvent(
    new CustomEvent(EVENT_NAME, {
      detail: { message, link },
    }),
  );
};

const BasketToastComponent = () => {
  // Bildiriş məlumatlarını saxlamaq üçün state
  const [toast, setToast] = useState<{
    message: string;
    link: string;
  } | null>(null);

  // Custom event-i dinləyir və gələn bildiriş məlumatlarını state-ə yazır
  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{
        message: string;
        link: string;
      }>;

      setToast(customEvent.detail);
    };

    window.addEventListener(EVENT_NAME, handler);

    // Komponent silindikdə event listener-i təmizləyir
    return () => window.removeEventListener(EVENT_NAME, handler);
  }, []);

  // Hər yeni bildiriş gələndə 2 saniyəlik taymer başladır
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(null), DURATION);

    // Yeni bildiriş gələndə əvvəlki taymeri təmizləyir
    return () => clearTimeout(timer);
  }, [toast]);

  // Bildiriş yoxdursa, komponent heç nə göstərmir
  if (!toast) return null;

  return (
    // Ekranın aşağı sağ hissəsində göstərilən bildiriş
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-25 right-5 z-9999 flex items-center gap-3 rounded-xl border border-(--line-color) bg-white px-5 py-4 shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-300"
    >
      {/* Bildirişin təsdiq ikonu */}
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-(--logo-color)/10">
        <FiCheck size={20} className="text-(--logo-color)" />
      </div>

      {/* Bildiriş mətni və link */}
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-gray-500">
          {toast.message}
        </p>

        <p className="max-w-60 truncate text-xs text-(--logo-color)" >
          {toast.link}
        </p>
      </div>
    </div>
  );
};

export default BasketToastComponent;