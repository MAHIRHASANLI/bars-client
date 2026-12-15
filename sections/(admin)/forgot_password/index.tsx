"use client";

import { Outfit } from "next/font/google";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import {
  HiOutlineArrowLeft,
  HiOutlineChartBar,
  HiOutlineCheckCircle,
  HiOutlineEnvelope,
  HiOutlineExclamationCircle,
} from "react-icons/hi2";

const outfit = Outfit({ subsets: ["latin"] });

const RESEND_SECONDS = 30;

const inputWrapClass =
  "group flex h-12 items-center gap-3 rounded-xl border border-[#e4e7ec] bg-white px-4 text-[#667085] transition-all duration-200 focus-within:border-(--logo-color) focus-within:text-(--logo-color) focus-within:ring-4 focus-within:ring-(--logo-color)/10 hover:border-(--logo-color)/40 dark:border-gray-800 dark:bg-white/5 dark:text-gray-400";

const inputClass =
  "h-full w-full bg-transparent text-sm text-[#1d2939] outline-none placeholder:text-[#98a2b3] dark:text-white dark:placeholder:text-gray-500";

const primaryBtnClass =
  "flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-(--logo-color) text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-(--logo-color)/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ForgotPasswordAdminSection = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  // Təkrar göndərmə üçün geri sayım
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const sendRequest = async () => {
    setError(null);

    if (!email.trim()) {
      setError("Email ünvanını daxil edin.");
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setError("Düzgün email ünvanı daxil edin.");
      return;
    }

    try {
      setLoading(true);

      // TODO: burada öz API sorğunu yaz
      // const res = await fetch("/api/auth/forgot-password", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email: email.trim() }),
      // });
      // if (!res.ok) throw new Error("Sorğu göndərilmədi, yenidən cəhd edin.");

      setSent(true);
      setCooldown(RESEND_SECONDS);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Xəta baş verdi, yenidən cəhd edin."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendRequest();
  };

  return (
    <section
      className={`${outfit.className} flex min-h-dvh items-center justify-center bg-[#f9fafb] px-4 py-10 dark:bg-gray-950`}
    >
      <div className="w-full max-w-110 rounded-2xl border border-[#e4e7ec] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:p-8 dark:border-gray-800 dark:bg-gray-900">
        {/* Logo */}
        <Link href="/" className="group mb-8 flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--logo-color) text-white transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-(--logo-color)/40">
            <HiOutlineChartBar size={22} />
          </span>
          <span className="text-2xl font-semibold text-[#101828] transition-colors duration-300 group-hover:text-(--logo-color) dark:text-white">
           BARS - Admin
          </span>
        </Link>

        {!sent ? (
          <>
            <h1 className="text-2xl font-semibold text-[#1d2939] dark:text-white">
              Parolu unutdun?
            </h1>
            <p className="mt-2 text-sm text-[#667085] dark:text-gray-400">
              Email ünvanını yaz, parolu sıfırlamaq üçün sənə link göndərək.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-[#344054] dark:text-gray-300"
                >
                  Email
                </label>
                <div className={inputWrapClass}>
                  <HiOutlineEnvelope size={20} className="shrink-0" />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400"
                >
                  <HiOutlineExclamationCircle
                    size={20}
                    className="mt-0.5 shrink-0"
                  />
                  <span>{error}</span>
                </div>
              )}

              <button type="submit" disabled={loading} className={primaryBtnClass}>
                {loading ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Göndərilir...
                  </>
                ) : (
                  "Sıfırlama linki göndər"
                )}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400">
              <HiOutlineCheckCircle size={36} />
            </div>

            <h1 className="mt-6 text-2xl font-semibold text-[#1d2939] dark:text-white">
              Emaili yoxla
            </h1>
            <p className="mt-2 text-sm text-[#667085] dark:text-gray-400">
              Parol sıfırlama linkini bu ünvana göndərdik:
            </p>
            <p className="mt-1 break-all text-sm font-medium text-[#1d2939] dark:text-white">
              {email}
            </p>
            <p className="mt-4 text-xs text-[#98a2b3]">
              Email gəlmədisə, spam qovluğuna da bax.
            </p>

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-left text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400"
              >
                <HiOutlineExclamationCircle
                  size={20}
                  className="mt-0.5 shrink-0"
                />
                <span>{error}</span>
              </div>
            )}

            <button
              type="button"
              onClick={sendRequest}
              disabled={loading || cooldown > 0}
              className={`${primaryBtnClass} mt-6`}
            >
              {loading ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Göndərilir...
                </>
              ) : cooldown > 0 ? (
                `Təkrar göndər (${cooldown}s)`
              ) : (
                "Təkrar göndər"
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setSent(false);
                setError(null);
                setCooldown(0);
              }}
              className="mt-4 cursor-pointer text-sm font-medium text-(--logo-color) transition-opacity duration-200 hover:underline hover:opacity-80"
            >
              Emaili dəyiş
            </button>
          </div>
        )}

        {/* Geri qayıt */}
        <Link
          href="/admin/signin"
          className="group mt-8 flex items-center justify-center gap-2 text-sm font-medium text-[#667085] transition-colors duration-200 hover:text-(--logo-color) dark:text-gray-400"
        >
          <HiOutlineArrowLeft
            size={18}
            className="transition-transform duration-200 group-hover:-translate-x-1"
          />
          Daxil ol səhifəsinə qayıt
        </Link>
      </div>
    </section>
  );
};

export default ForgotPasswordAdminSection;