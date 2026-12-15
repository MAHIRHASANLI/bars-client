"use client";

import { IconType } from "react-icons";
import {
  HiOutlineBuildingOffice2,
  HiOutlineChartBar,
  HiOutlineChatBubbleLeftRight,
  HiOutlineChevronDown,
  HiOutlineCog6Tooth,
  HiOutlineCube,
  HiOutlineDocumentText,
  HiOutlineMapPin,
  HiOutlinePhoto,
  HiOutlineRectangleStack,
  HiOutlineShoppingCart,
  HiOutlineSquares2X2,
  HiOutlineTag,
  HiOutlineUsers,
} from "react-icons/hi2";
import { Outfit } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const outfit = Outfit({ subsets: ["latin"] });

type NavItem = {
  name: string;
  icon: IconType;
  path?: string;
  subItems?: { name: string; path: string }[];
};

const sections: { title: string; items: NavItem[] }[] = [
  {
    title: "ƏSAS",
    items: [
      {
        name: "İdarə paneli",
        icon: HiOutlineSquares2X2,
        path: "/admin/dashboard",
      },
      {
        name: "Məhsullar",
        icon: HiOutlineCube,
        path: "/admin/products",
      },
      {
        name: "Kateqoriyalar",
        icon: HiOutlineRectangleStack,
        path: "/admin/categories",
      },
      {
        name: "Brendlər",
        icon: HiOutlineTag,
        path: "/admin/brands",
      },
      {
        name: "Tərəfdaşlar",
        icon: HiOutlineBuildingOffice2,
        path: "/admin/partners",
      },
      {
        name: "Filiallar",
        icon: HiOutlineMapPin,
        path: "/admin/branches",
      },
    ],
  },
  {
    title: "MƏZMUN VƏ İDARƏETMƏ",
    items: [
      {
        name: "Bütün yazılar",
        icon: HiOutlineDocumentText,
        path: "/admin/blogs",
      },
      {
        name: "Mesajlar",
        icon: HiOutlineChatBubbleLeftRight,
        path: "/admin/messages",
      },
      {
        name: "Sifarişlər",
        icon: HiOutlineShoppingCart,
        path: "/admin/orders",
      },
      {
        name: "İstifadəçilər",
        icon: HiOutlineUsers,
        path: "/admin/users",
      },
      {
        name: "Bannerlər",
        icon: HiOutlinePhoto,
        path: "/admin/banners",
      },
      {
        name: "Parametrlər",
        icon: HiOutlineCog6Tooth,
        path: "/admin/settings",
      },
    ],
  },
];

const itemClass = (active: boolean) =>
  `group relative flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition-all duration-200 ease-out ${
    active
      ? "bg-[#ecf3ff] text-(--logo-color) before:absolute before:left-0 before:top-1/2 before:h-6 before:w-1 before:-translate-y-1/2 before:rounded-r-full before:bg-(--logo-color)"
      : "text-[#344054] hover:bg-[#ecf3ff]/70 hover:text-(--logo-color) hover:shadow-sm"
  }`;

const findOpen = (pathname: string) =>
  sections
    .flatMap((s) => s.items)
    .find((i) => i.subItems?.some((sub) => sub.path === pathname))?.name ??
  null;

export default function SidebarComponent({
  collapsed = false,
  mobileOpen = false,
  onClose,
}: {
  collapsed?: boolean;
  mobileOpen?: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(() => findOpen(pathname));
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpenMenu(findOpen(pathname));
  }

  return (
    <aside
      className={`${outfit.className} fixed left-0 top-0 z-[70] flex h-dvh shrink-0 flex-col border-r border-[#e4e7ec] bg-white px-5 transition-all duration-300 lg:visible lg:sticky lg:z-auto lg:translate-x-0 ${
        mobileOpen ? "visible translate-x-0" : "invisible -translate-x-full"
      } ${collapsed ? "w-[90px]" : "w-[290px]"}`}
    >
      <Link href="/" className="group flex items-center gap-3 pb-7 pt-5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-(--logo-color) text-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-(--logo-color)/40">
          <HiOutlineChartBar size={20} />
        </span>
        {!collapsed && (
          <span className="text-2xl font-semibold text-[#101828] transition-colors duration-300 group-hover:text-(--logo-color)">
            Admin
          </span>
        )}
      </Link>

      <nav className="flex-1 overflow-y-auto pb-6">
        {sections.map((section) => (
          <div key={section.title} className="mb-4">
            <h2 className="mb-4 text-xs leading-5 text-[#98a2b3]">
              {collapsed ? "•••" : section.title}
            </h2>
            <ul className="flex flex-col gap-1">
              {section.items.map(({ name, icon: Icon, path, subItems }) => {
                const isOpen = openMenu === name;
                const content = (
                  <>
                    <Icon
                      size={22}
                      strokeWidth={1.5}
                      className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                    />
                    {!collapsed && (
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        {name}
                      </span>
                    )}
                  </>
                );

                return (
                  <li key={name}>
                    {subItems ? (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenMenu(isOpen ? null : name)}
                        className={itemClass(isOpen)}
                      >
                        {content}
                        {!collapsed && (
                          <HiOutlineChevronDown
                            size={20}
                            strokeWidth={1.5}
                            className={`ml-auto transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                          />
                        )}
                      </button>
                    ) : (
                      <Link
                        href={path!}
                        title={collapsed ? name : undefined}
                        className={itemClass(pathname === path)}
                      >
                        {content}
                      </Link>
                    )}

                    {isOpen && !collapsed && (
                      <ul className="ml-9 mt-2 flex flex-col gap-1 animate-in fade-in slide-in-from-top-1 duration-200">
                        {subItems?.map((sub) => (
                          <li key={sub.path}>
                            <Link
                              href={sub.path}
                              className={itemClass(pathname === sub.path)}
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}