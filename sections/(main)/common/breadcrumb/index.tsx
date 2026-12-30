"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiChevronRight, FiHome } from "react-icons/fi";
import {
  getCategoryBreadcrumb,
  getPageBreadcrumb,
} from "@/api/breadcrumb/get_breadcrumb";
import { BreadcrumbItem } from "@/types/common/breadcrumb_type";
import BreadcrumbLoading from "./loading";

const BreadcrumbSection = () => {
  const pathname = usePathname();
  const [data, setData] = useState<{ path: string; items: BreadcrumbItem[] } | null>(null);

  // Cari səhifənin məlumatı hələ gəlməyibsə, yüklənir
  const loading = data?.path !== pathname;
  const breadcrumb = loading ? [] : data.items;

  useEffect(() => {
    if (pathname === "/") return;

    let isActive = true;

    const fetchBreadcrumb = async () => {
      let items: BreadcrumbItem[] = [];

      try {
        items = pathname.startsWith("/category/")
          ? await getCategoryBreadcrumb(pathname.replace(/^\/category\//, ""))
          : getPageBreadcrumb(pathname.split("/").filter(Boolean).at(-1)!);
      } catch (error) {
        console.error("Breadcrumb error:", error);
      }

      if (isActive) setData({ path: pathname, items });
    };

    fetchBreadcrumb();

    return () => {
      isActive = false;
    };
  }, [pathname]);

  if (pathname === "/" || (!loading && breadcrumb.length === 0)) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className="fluid relative z-10 mb-4 border-y border-(--line-color) p-1.5 max-[800px]:mb-3 max-[800px]:p-1"
    >
      <div className="main-container">
        <ol className="flex flex-wrap items-center gap-1 max-[800px]:gap-x-0.5 max-[800px]:gap-y-0">
          <li className="flex items-center">
            <Link
              href="/"
              className="flex items-center text-sm font-semibold text-(--logo-color) hover:text-(--logo-color-hover)"
            >
              <FiHome className="mr-1 size-3" />
              <span className="py-0.5 max-[800px]:hidden">Ana səhifə</span>
            </Link>
            <FiChevronRight className="mx-1 size-4 text-(--logo-color)" />
          </li>

          {loading ? (
            <BreadcrumbLoading />
          ) : (
            breadcrumb.map((item, index) => {
              const isLast = index === breadcrumb.length - 1;

              return (
                <li key={item.url ?? item.slug} className="flex min-w-0 items-center">
                  {isLast ? (
                    <span className="mx-1 truncate py-0.5 text-sm text-(--secondary-color) max-[800px]:mx-0.5 max-[800px]:max-w-[60vw] max-[800px]:text-xs">
                      {item.name}
                    </span>
                  ) : (
                    <>
                      <Link
                        href={item.url ?? `/${item.slug}`}
                        className="mx-1 py-0.5 text-sm font-medium text-(--logo-color) hover:text-(--logo-color-hover) max-[800px]:mx-0.5 max-[800px]:text-xs"
                      >
                        {item.name}
                      </Link>
                      <FiChevronRight className="mx-1 size-4 shrink-0 text-(--logo-color) max-[800px]:mx-0.5 max-[800px]:size-3" />
                    </>
                  )}
                </li>
              );
            })
          )}
        </ol>
      </div>
    </nav>
  );
};

export default BreadcrumbSection;