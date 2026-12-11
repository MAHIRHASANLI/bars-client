"use client";

import { FiHome, FiChevronRight } from "react-icons/fi";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getNavigationBySlug } from "@/utils/get_navigation_by_slug";

const BreadcrumbSection = () => {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }
const paths = pathname.split("/").filter(Boolean);

const breadcrumbItems = paths
  .map((_, index) => {
    let href = `/${paths.slice(0, index + 1).join("/")}`;

    // Product sözünü category ilə əvəz et
    href = href.replace(/^\/product\//, "/category/");

    const item = getNavigationBySlug(
      href.startsWith("/category/")
        ? href.split("/").at(-1)!
        : href
    );

    if (!item) return null;

    return {
      name: item.name,
      slug: href,
    };
  })
  .filter((item) => item !== null);
//  if (breadcrumbItems.length === 0) return null;
  return (
    <nav
      aria-label="Breadcrumb"
      className="fluid relative z-10 mb-4 border-y border-(--line-color) p-1.5 max-[800px]:mb-3 max-[800px]:p-1"
    >
      <div className="main-container">
        <ol className="flex flex-wrap items-center gap-1 max-[800px]:gap-x-0.5 max-[800px]:gap-y-0">
          {/* Ana səhifə */}
          <Link
            href="/"
            className="flex items-center text-sm font-semibold text-(--logo-color) hover:text-(--logo-color-hover)"
          >
            <FiHome className="mr-1 size-3" />
            <li className="py-0.5 max-[800px]:hidden">Ana səhifə</li>
            <FiChevronRight className="mx-1 size-4 text-(--logo-color)" />
          </Link>

          {breadcrumbItems.map(({ name, slug = "" }, index) => {
            const isLast = index === breadcrumbItems.length - 1;

            return (
              <li key={slug} className="flex min-w-0 items-center">
                {isLast ? (
                  // Sonuncu element: uzun adlar mobildə sətirə sığmasa, sonu kəsilir
                  <span className="mx-1 truncate py-0.5 text-sm text-(--secondary-color) max-[800px]:mx-0.5 max-[800px]:max-w-[60vw] max-[800px]:text-xs">
                    {name}
                  </span>
                ) : (
                  <Link
                    href={slug}
                    className="mx-1 py-0.5 text-sm font-semibold text-(--logo-color) hover:text-(--logo-color-hover) max-[800px]:mx-0.5 max-[800px]:text-xs"
                  >
                    {name}
                  </Link>
                )}

                {!isLast && (
                  <FiChevronRight className="mx-1 size-4 shrink-0 text-(--logo-color) max-[800px]:mx-0.5 max-[800px]:size-3" />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};

export default BreadcrumbSection;
