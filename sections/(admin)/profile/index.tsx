"use client";

import Image from "next/image";
import { ChangeEvent, FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import {
  HiOutlineCamera,
  HiOutlineCheckCircle,
  HiOutlineEnvelope,
  HiOutlineExclamationCircle,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineLockClosed,
  HiOutlinePhone,
  HiOutlineUser,
} from "react-icons/hi2";
import img from "@/images/mahir .png";

const cardClass =
  "rounded-2xl border border-[#e4e7ec] bg-white p-6 transition-shadow duration-300 hover:shadow-lg dark:border-gray-800 dark:bg-white/5";

const inputWrapClass =
  "group flex h-12 items-center gap-3 rounded-xl border border-[#e4e7ec] bg-white px-4 text-[#667085] transition-all duration-200 focus-within:border-(--logo-color) focus-within:text-(--logo-color) focus-within:ring-4 focus-within:ring-(--logo-color)/10 hover:border-(--logo-color)/40 dark:border-gray-800 dark:bg-white/5 dark:text-gray-400";

const inputClass =
  "h-full w-full bg-transparent text-sm text-[#1d2939] outline-none placeholder:text-[#98a2b3] dark:text-white dark:placeholder:text-gray-500";

const primaryBtnClass =
  "flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-(--logo-color) px-6 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-(--logo-color)/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none";

type Message = { type: "success" | "error"; text: string } | null;

const Alert = ({ message }: { message: Message }) => {
  if (!message) return null;
  const isError = message.type === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${
        isError
          ? "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
          : "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
      }`}
    >
      {isError ? (
        <HiOutlineExclamationCircle size={20} className="mt-0.5 shrink-0" />
      ) : (
        <HiOutlineCheckCircle size={20} className="mt-0.5 shrink-0" />
      )}
      <span>{message.text}</span>
    </div>
  );
};

const Field = ({
  id,
  label,
  icon,
  children,
}: {
  id: string;
  label: string;
  icon: ReactNode;
  children: ReactNode;
}) => (
  <div>
    <label
      htmlFor={id}
      className="mb-2 block text-sm font-medium text-[#344054] dark:text-gray-300"
    >
      {label}
    </label>
    <div className={inputWrapClass}>
      <span className="shrink-0">{icon}</span>
      {children}
    </div>
  </div>
);

const PasswordField = ({
  id,
  label,
  value,
  onChange,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
}) => {
  const [show, setShow] = useState(false);

  return (
    <Field id={id} label={label} icon={<HiOutlineLockClosed size={20} />}>
      <input
        id={id}
        type={show ? "text" : "password"}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
      <button
        type="button"
        onClick={() => setShow((prev) => !prev)}
        aria-label={show ? "Parolu gizlət" : "Parolu göstər"}
        className="shrink-0 cursor-pointer rounded-lg p-1 text-[#667085] transition-colors duration-200 hover:bg-[#ecf3ff] hover:text-(--logo-color) dark:text-gray-400 dark:hover:bg-gray-800"
      >
        {show ? <HiOutlineEyeSlash size={20} /> : <HiOutlineEye size={20} />}
      </button>
    </Field>
  );
};

const ProfileSection = () => {
  const fileRef = useRef<HTMLInputElement>(null);

  // Profil məlumatları
  const [avatar, setAvatar] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("Mahir");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("admin@example.com");
  const [phone, setPhone] = useState("");
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMsg, setProfileMsg] = useState<Message>(null);

  // Parol
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState<Message>(null);

  // Yaddaşı təmizlə
  useEffect(() => {
    return () => {
      if (avatar) URL.revokeObjectURL(avatar);
    };
  }, [avatar]);

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setProfileMsg({ type: "error", text: "Yalnız şəkil faylı seçin." });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setProfileMsg({ type: "error", text: "Şəkil 2 MB-dan böyük olmamalıdır." });
      return;
    }

    setProfileMsg(null);
    setAvatar(URL.createObjectURL(file));
    // TODO: faylı serverə yüklə (FormData ilə)
  };

  const handleProfileSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setProfileMsg(null);

    if (!firstName.trim() || !email.trim()) {
      setProfileMsg({ type: "error", text: "Ad və email boş ola bilməz." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setProfileMsg({ type: "error", text: "Düzgün email ünvanı daxil edin." });
      return;
    }

    try {
      setProfileLoading(true);

      // TODO: API sorğusu
      // const res = await fetch("/api/profile", {
      //   method: "PUT",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ firstName, lastName, email, phone }),
      // });
      // if (!res.ok) throw new Error("Məlumatlar yadda saxlanmadı.");

      setProfileMsg({ type: "success", text: "Məlumatlar yadda saxlandı." });
    } catch (err) {
      setProfileMsg({
        type: "error",
        text: err instanceof Error ? err.message : "Xəta baş verdi.",
      });
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPasswordMsg(null);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordMsg({ type: "error", text: "Bütün sahələri doldurun." });
      return;
    }
    if (newPassword.length < 8) {
      setPasswordMsg({
        type: "error",
        text: "Yeni parol ən azı 8 simvol olmalıdır.",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: "error", text: "Yeni parollar uyğun gəlmir." });
      return;
    }
    if (newPassword === currentPassword) {
      setPasswordMsg({
        type: "error",
        text: "Yeni parol cari parolla eyni ola bilməz.",
      });
      return;
    }

    try {
      setPasswordLoading(true);

      // TODO: API sorğusu
      // const res = await fetch("/api/profile/password", {
      //   method: "PUT",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ currentPassword, newPassword }),
      // });
      // if (!res.ok) throw new Error("Cari parol yanlışdır.");

      setPasswordMsg({ type: "success", text: "Parol uğurla dəyişdirildi." });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPasswordMsg({
        type: "error",
        text: err instanceof Error ? err.message : "Xəta baş verdi.",
      });
    } finally {
      setPasswordLoading(false);
    }
  };

  const fullName = `${firstName} ${lastName}`.trim();

  return (
    <div className="p-4 lg:p-6">
      <h1 className="text-2xl font-semibold text-[#1d2939] dark:text-white">
        Hesab parametrləri
      </h1>
      <p className="mt-1 text-sm text-[#667085] dark:text-gray-400">
        Profil məlumatlarını və parolunu buradan idarə et.
      </p>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        {/* Profil kartı */}
        <div className={`${cardClass} flex flex-col items-center text-center xl:self-start`}>
          <div className="group relative">
            <Image
              src={avatar ?? img}
              alt="Profil şəkli"
              width={112}
              height={112}
              unoptimized={!!avatar}
              className="size-28 rounded-2xl object-cover ring-4 ring-transparent transition-all duration-300 group-hover:ring-(--logo-color)/30"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              aria-label="Şəkli dəyiş"
              className="absolute -bottom-2 -right-2 flex size-9 cursor-pointer items-center justify-center rounded-xl bg-(--logo-color) text-white shadow-md transition-all duration-200 hover:scale-110 hover:shadow-lg"
            >
              <HiOutlineCamera size={18} />
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </div>

          <h2 className="mt-6 text-lg font-semibold text-[#1d2939] dark:text-white">
            {fullName || "Super Admin"}
          </h2>
          <p className="mt-1 text-sm text-[#667085] dark:text-gray-400">
            Super Admin
          </p>
          <p className="mt-1 break-all text-sm text-[#98a2b3]">{email}</p>
          <p className="mt-4 text-xs text-[#98a2b3]">
            JPG, PNG və ya WEBP. Maksimum 2 MB.
          </p>
        </div>

        <div className="space-y-6 xl:col-span-2">
          {/* Şəxsi məlumatlar */}
          <form onSubmit={handleProfileSubmit} noValidate className={cardClass}>
            <h3 className="text-lg font-semibold text-[#1d2939] dark:text-white">
              Şəxsi məlumatlar
            </h3>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field id="firstName" label="Ad" icon={<HiOutlineUser size={20} />}>
                <input
                  id="firstName"
                  type="text"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field id="lastName" label="Soyad" icon={<HiOutlineUser size={20} />}>
                <input
                  id="lastName"
                  type="text"
                  autoComplete="family-name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field id="email" label="Email" icon={<HiOutlineEnvelope size={20} />}>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field id="phone" label="Telefon" icon={<HiOutlinePhone size={20} />}>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+994 50 000 00 00"
                  className={inputClass}
                />
              </Field>
            </div>

            {profileMsg && (
              <div className="mt-5">
                <Alert message={profileMsg} />
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button type="submit" disabled={profileLoading} className={primaryBtnClass}>
                {profileLoading ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Saxlanılır...
                  </>
                ) : (
                  "Yadda saxla"
                )}
              </button>
            </div>
          </form>

          {/* Parolu dəyiş */}
          <form onSubmit={handlePasswordSubmit} noValidate className={cardClass}>
            <h3 className="text-lg font-semibold text-[#1d2939] dark:text-white">
              Parolu dəyiş
            </h3>
            <p className="mt-1 text-sm text-[#667085] dark:text-gray-400">
              Yeni parol ən azı 8 simvol olmalıdır.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <PasswordField
                  id="currentPassword"
                  label="Cari parol"
                  value={currentPassword}
                  onChange={setCurrentPassword}
                  autoComplete="current-password"
                />
              </div>

              <PasswordField
                id="newPassword"
                label="Yeni parol"
                value={newPassword}
                onChange={setNewPassword}
                autoComplete="new-password"
              />

              <PasswordField
                id="confirmPassword"
                label="Yeni parolu təkrarla"
                value={confirmPassword}
                onChange={setConfirmPassword}
                autoComplete="new-password"
              />
            </div>

            {passwordMsg && (
              <div className="mt-5">
                <Alert message={passwordMsg} />
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button type="submit" disabled={passwordLoading} className={primaryBtnClass}>
                {passwordLoading ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Dəyişdirilir...
                  </>
                ) : (
                  "Parolu dəyiş"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;