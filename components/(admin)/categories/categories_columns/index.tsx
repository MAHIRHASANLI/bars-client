
import Link from "next/link";
import {
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlineRectangleStack,
} from "react-icons/hi2";

import { CategoryType } from "@/types/links";
import { DataTableColumn } from "../../common/data_table_types";

export const categoriesColumns: DataTableColumn<CategoryType>[] = [
  {
    key: "order",
    title: "Sıra",
    render: (category) => (
      <span className="text-sm text-gray-600 dark:text-gray-300">
        {category.order}
      </span>
    ),
  },
  {
    key: "name",
    title: "Kateqoriya",
    render: (category) => {
      const isChild = category.parentId !== null;

      return (
        <div
          className="flex items-center gap-3"
          style={{
            paddingLeft: isChild ? "32px" : "0px",
          }}
        >
          {isChild && (
            <span className="relative flex h-9 w-4 shrink-0 items-center justify-center">
              <span className="absolute left-1/2 top-0 h-1/2 w-px -translate-x-1/2 bg-gray-300 dark:bg-gray-600" />
              <span className="absolute left-1/2 top-1/2 w-3 -translate-y-1/2 border-t border-gray-300 dark:border-gray-600" />
            </span>
          )}

          <span
            className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${
              isChild
                ? "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                : "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
            }`}
          >
            <HiOutlineRectangleStack size={19} />
          </span>

          <div className="flex min-w-0 flex-col gap-1">
            <span
              className={`truncate ${
                isChild
                  ? "text-sm font-medium text-gray-700 dark:text-gray-300"
                  : "font-semibold text-gray-800 dark:text-white"
              }`}
            >
              {category.name}
            </span>

            {!isChild && category.children?.length > 0 && (
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {category.children.length} alt kateqoriya
              </span>
            )}
          </div>
        </div>
      );
    },
  },
  {
    key: "slug",
    title: "Slug",
    render: (category) => (
      <span className="text-sm text-gray-600 dark:text-gray-300">
        /{category.slug}
      </span>
    ),
  },
  {
    key: "showInNavbar",
    title: "Navbar",
    render: (category) => (
      <span
        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
          category.showInNavbar
            ? "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
            : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
        }`}
      >
        {category.showInNavbar ? "Göstərilir" : "Gizlidir"}
      </span>
    ),
  },
  {
    key: "showInCategorySection",
    title: "Kateqoriya bölməsi",
    render: (category) => (
      <span
        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
          category.showInCategorySection
            ? "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
            : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
        }`}
      >
        {category.showInCategorySection ? "Göstərilir" : "Gizlidir"}
      </span>
    ),
  },
  {
    key: "actions",
    title: "Əməliyyatlar",
    render: (category) => (
      <div className="flex items-center gap-2">
        <Link
          href={`/admin/categories/edit/${category.id}`}
          title="Redaktə et"
          aria-label={`${category.name} kateqoriyasını redaktə et`}
          className="flex size-9 cursor-pointer items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:text-gray-400"
        >
          <HiOutlinePencilSquare size={18} />
        </Link>

        <button
          type="button"
          title="Sil"
          aria-label={`${category.name} kateqoriyasını sil`}
          onClick={() => {
            console.log("Silinəcək kateqoriya:", category.id);
          }}
          className="flex size-9 cursor-pointer items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-red-500 hover:text-red-600 dark:border-gray-700 dark:text-gray-400"
        >
          <HiOutlineTrash size={18} />
        </button>
      </div>
    ),
  },
];
