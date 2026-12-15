"use client";

import { Outfit } from "next/font/google";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  HiOutlineChartBar,
  HiOutlineEnvelope,
  HiOutlineExclamationCircle,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineLockClosed,
} from "react-icons/hi2";

const outfit = Outfit({ subsets: ["latin"] });

const inputWrapClass =
  "group flex h-12 items-center gap-3 rounded-xl border border-[#e4e7ec] bg-white px-4 text-[#667085] transition-all duration-200 focus-within:border-(--logo-color) focus-within:text-(--logo-color) focus-within:ring-4 focus-within:ring-(--logo-color)/10 hover:border-(--logo-color)/40 dark:border-gray-800 dark:bg-white/5 dark:text-gray-400";

const inputClass =
  "h-full w-full bg-transparent text-sm text-[#1d2939] outline-none placeholder:text-[#98a2b3] dark:text-white dark:placeholder:text-gray-500";

const SignInAdminSection = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Email və parolu daxil edin.");
      return;
    }

    try {
      setLoading(true);

      // TODO: burada öz API sorğunu yaz
      // const res = await fetch("/api/auth/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email, password, remember }),
      // });
      // if (!res.ok) throw new Error("Email və ya parol yanlışdır.");

      router.push("/admin/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Xəta baş verdi, yenidən cəhd edin."
      );
    } finally {
      setLoading(false);
    }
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

        <h1 className="text-2xl font-semibold text-[#1d2939] dark:text-white">
          Daxil ol
        </h1>
        <p className="mt-2 text-sm text-[#667085] dark:text-gray-400">
          İdarə panelinə daxil olmaq üçün məlumatlarını yaz.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
          {/* Email */}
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

          {/* Parol */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-[#344054] dark:text-gray-300"
            >
              Parol
            </label>
            <div className={inputWrapClass}>
              <HiOutlineLockClosed size={20} className="shrink-0" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Parolunu daxil et"
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Parolu gizlət" : "Parolu göstər"}
                className="shrink-0 cursor-pointer rounded-lg p-1 text-[#667085] transition-colors duration-200 hover:bg-[#ecf3ff] hover:text-(--logo-color) dark:text-gray-400 dark:hover:bg-gray-800"
              >
                {showPassword ? (
                  <HiOutlineEyeSlash size={20} />
                ) : (
                  <HiOutlineEye size={20} />
                )}
              </button>
            </div>
          </div>

          {/* Məni xatırla + Parolu unutdum */}
          <div className="flex items-center justify-between gap-3 text-sm">
            <label className="flex cursor-pointer items-center gap-2 text-[#344054] dark:text-gray-300">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="size-4 cursor-pointer rounded border-[#d0d5dd] accent-(--logo-color)"
              />
              Məni xatırla
            </label>
            <Link
              href="/admin/forgot_password"
              className="font-medium text-(--logo-color) transition-opacity duration-200 hover:underline hover:opacity-80"
            >
              Parolu unutdun?
            </Link>
          </div>

          {/* Xəta */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400"
            >
              <HiOutlineExclamationCircle size={20} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Düymə */}
          <button
            type="submit"
            disabled={loading}
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-(--logo-color) text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-(--logo-color)/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none"
          >
            {loading ? (
              <>
                <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                Daxil olunur...
              </>
            ) : (
              "Daxil ol"
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default SignInAdminSection;