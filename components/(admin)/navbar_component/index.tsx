"use client";

import SearchInputComponent from "@/components/(main)/navbar/search_input";
import { Outfit } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  HiOutlineBars3BottomLeft,
  HiOutlineBell,
  HiOutlineChevronDown,
} from "react-icons/hi2";
import img from "@/images/mahir .png";

const outfit = Outfit({ subsets: ["latin"] });

const userLinks = [
  { name: "Hesab parametrləri", path: "/admin/profile" },
  { name: "Çıxış et", path: "/admin/signin" },
];

const buttonClass =
  "group relative flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#e4e7ec] text-[#667085] shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-(--logo-color)/40 hover:bg-[#ecf3ff] hover:text-(--logo-color) hover:shadow-md active:translate-y-0 dark:border-gray-800 dark:text-gray-400 dark:hover:border-(--logo-color)/50 dark:hover:bg-gray-800 dark:hover:text-white";

const menuClass =
  "absolute right-0 top-full mt-3 w-60 origin-top-right rounded-2xl border border-[#e4e7ec] bg-white p-3 text-sm shadow-lg animate-in fade-in zoom-in-95 slide-in-from-top-1 duration-200 dark:border-gray-800 dark:bg-gray-900";

export default function NavbarComponent({
  onToggleSidebar,
}: {
  onToggleSidebar?: () => void;
}) {
  const [openMenu, setOpenMenu] = useState<"bell" | "user" | null>(null);
  const [hasNew, setHasNew] = useState(true);

  const toggle = (menu: "bell" | "user") =>
    setOpenMenu(openMenu === menu ? null : menu);

  // Escape menyunu bağlayır
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`${outfit.className} sticky top-0 z-50 flex h-16 w-full shrink-0 items-center gap-2 border-b border-[#e4e7ec] bg-white px-3 sm:gap-4 lg:h-[77px] lg:px-6 dark:border-gray-800 dark:bg-gray-900`}
    >
      <button
        type="button"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
        className={buttonClass}
      >
        <HiOutlineBars3BottomLeft
          size={20}
          className="transition-transform duration-200 group-hover:scale-110"
        />
      </button>

      {/* Axtarış qalan yeri tutur, mobildə daralır */}
      <div className="min-w-0 max-w-[430px] flex-1">
        <SearchInputComponent />
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => {
              toggle("bell");
              setHasNew(false);
            }}
            className={buttonClass}
          >
            <HiOutlineBell
              size={20}
              className="origin-top transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
            />
            {hasNew && (
              <span className="absolute -right-0.5 -top-0.5 flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#fd853a] opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-[#fd853a]" />
              </span>
            )}
          </button>
          {openMenu === "bell" && (
            <div className={`${menuClass} text-[#667085]`}>
              Bildirişlər yoxdur
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="User menu"
            aria-expanded={openMenu === "user"}
            onClick={() => toggle("user")}
            className="group flex cursor-pointer items-center gap-3 rounded-xl p-1 text-sm font-medium text-[#344054] transition-colors duration-200 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <Image
              src={img}
              alt="User"
              width={44}
              height={44}
              className="size-10 rounded-xl object-cover ring-2 ring-transparent transition-all duration-300 group-hover:scale-105 group-hover:ring-(--logo-color)/50"
            />
            <span className="hidden transition-colors duration-200 group-hover:text-(--logo-color) sm:block">
              Super Admin
            </span>
            <HiOutlineChevronDown
              size={18}
              className={`hidden transition-transform duration-300 sm:block ${
                openMenu === "user" ? "rotate-180" : ""
              }`}
            />
          </button>
          {openMenu === "user" && (
            <ul className={menuClass}>
              {userLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-lg px-3 py-2 text-[#344054] transition-all duration-200 hover:translate-x-1 hover:bg-[#ecf3ff] hover:text-(--logo-color) dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
}