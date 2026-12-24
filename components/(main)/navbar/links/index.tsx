"use client";
import { getDataAllCategories } from "@/api/categories_request";
import { CategoryType, NavigationTypes, NavLinkType } from "@/types/category";
import { generateCategoryUrl } from "@/utils/generate_category_url";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinkDatas: NavLinkType[] = [
  {
    name: "Axtarış nəticələri",
    slug: "/search",
    showInNavbar: false,
    order: 100,
  },
  {
    name: "Ustalar üçün",
    slug: "/ustalar-ucun",
    showInNavbar: true,
    order: 200,
  },
  {
    name: "Seçilmişlər",
    slug: "/favorites",
    showInNavbar: false,
    order: 200,
  },
  {
    name: "Filiallar",
    slug: "/branches",
    showInNavbar: true,
    order: 300,
  },
  {
    name: "Texniki servis",
    slug: "/isupport",
    showInNavbar: true,
    order: 400,
  },
  {
    name: "Brendlər",
    slug: "/brands",
    showInNavbar: true,
    order: 500,
  },
  {
    name: "Əlaqə",
    slug: "/contact",
    showInNavbar: true,
    order: 600,
  },
];

export const LinksComponent = ({
  handleCloseMenu,
}: {
  handleCloseMenu?: () => void;
}) => {
  const [categoryDatas, setCategoryDatas] = useState<CategoryType[]>([]);

useEffect(() => {
  const fetchCategories = async () => {
    try {
      const response = await getDataAllCategories();
      setCategoryDatas(response);
    } catch (error) {
      console.error("Kateqoriyalar yüklənmədi:", error);
    }
  };

  fetchCategories();
}, []);

  console.log("ss: ", categoryDatas)
const allNavigationDatas: NavigationTypes[] = [
  ...categoryDatas,
  ...navLinkDatas,
].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.blur();

    setTimeout(() => {
      handleCloseMenu?.();
    }, 300);
  };

  // Linklərin ümumi CSS class-ı.
  const classLink =
    "text-black text-[14px] hover:text-(--logo-color) relative min-[1000px]:after:block after:absolute after:content-[''] after:w-full min-[1000px]:after:h-px after:bottom-0 after:opacity-0 after:bg-(--logo-color) hover:after:opacity-100";

  return (
    <ul className="min-[1000px]:flex min-[1000px]:justify-between min-[1000px]:pt-px min-[1000px]:mb-6 min-[1000px]:gap-2">
      {allNavigationDatas
        .filter((item) => item.showInNavbar)
        .map((item) => {
          // Kateqoriya və adi linki ayırır.
          const isCategory = "children" in item;

          // Kateqoriyanın alt elementləri.
          const children = isCategory ? item.children : [];

          const hasChildren = children.length > 0;

          // Kateqoriya və ya adi link üçün URL.
          const href = isCategory ? generateCategoryUrl(item) : item.slug;

          // Ustalar üçün linkini ayırır.
          const isSeparated = item.slug === "/ustalar-ucun";

          return (
            <li
              key={isCategory ? `category-${item.id}` : `link-${item.slug}`}
              className={`
                group relative
                max-[1000px]:border-px
                max-[1000px]:border-t
                max-[1000px]:border-(--secondary-color)
                max-[1000px]:pt-2
                max-[1000px]:pb-2
                ${
                  isSeparated
                    ? "after:content-[''] min-[1000px]:after:absolute after:-left-6 h-3 after:-top-1 after:translate-y-1/2 after:h-4 after:w-px ml-6 after:bg-(--secondary-color)"
                    : ""
                }
              `}
            >
              {/* Əsas link */}
              <Link href={href} className={classLink} onClick={handleLinkClick}>
                {item.name}
              </Link>

              {/* Alt kateqoriyalar */}
              {hasChildren && isCategory && (
                <ul
                  className="
                    absolute left-0 top-6 z-50 min-w-62
                    bg-white p-5 py-2
                    shadow-[0px_2px_8px_rgba(99,99,99,0.2)]
                    invisible translate-y-1 opacity-0
                    transition duration-200
                    group-hover:visible
                    group-hover:translate-y-0
                    group-hover:opacity-100
                    group-focus-within:visible
                    group-focus-within:translate-y-0
                    group-focus-within:opacity-100
                    max-[999px]:static
                    max-[999px]:visible
                    max-[999px]:translate-y-0
                    max-[999px]:pl-4
                    max-[999px]:pt-2
                    max-[999px]:opacity-100
                    max-[999px]:shadow-none
                  "
                >
                  {children
                    .filter((child) => child.showInNavbar)
                    .map((child) => (
                      <li key={child.id}>
                        <Link
                          href={generateCategoryUrl(item, child)}
                          className={`pt-4 ${classLink}`}
                          onClick={handleLinkClick}
                        >
                          {child.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              )}
            </li>
          );
        })}
    </ul>
  );
};

export default LinksComponent;
