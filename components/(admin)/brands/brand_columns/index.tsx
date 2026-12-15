
import Link from "next/link";
import {
  HiOutlinePencilSquare,
  HiOutlineTrash,
} from "react-icons/hi2";

import { DataTableColumn } from "../../common/data_table_types";
import { BrandType } from "@/api/linklerin_muveqqeti_yerlesmesi";


export const brandColumns: DataTableColumn<BrandType>[] = [
    {
    key: "order",
    title: "Sıra",
    render: (brend) => (
      <span className="text-sm text-gray-600 dark:text-gray-300">
        {brend.order}
      </span>
    ),
  },
  {
    key: "name",
    title: "Brend",
    render: (brand) => (
      <span className="font-medium text-gray-800 dark:text-white">
        {brand.name}
      </span>
    ),
  },
  
 {
    key: "country",
    title: "Ölkə",
    render: (brand) => (
      <span className="text-sm text-gray-600 dark:text-gray-300">
        {brand.country || "—"}
      </span>
    ),
  },
  {
    key: "productCount",
    title: "Məhsul sayı",
    render: (brand) => (
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {brand.productCount}
      </span>
    ),
  },
  
  {
    key: "website",
    title: "Vebsayt",
    render: (brand) =>
      brand.websiteUrl ? (
        <a
          href={brand.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-(--logo-color) hover:underline"
        >
          Sayta keçid
        </a>
      ) : (
        <span className="text-gray-400">—</span>
      ),
  },
  {
    key: "status",
    title: "Status",
    render: (brand) => (
      <span
        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
          brand.isPublished
            ? "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400"
            : "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400"
        }`}
      >
        {brand.isPublished ? "Aktiv" : "Deaktiv"}
      </span>
    ),
  },
  {
    key: "actions",
    title: "Əməliyyatlar",
    className: "whitespace-nowrap",
    render: (brand) => (
      <div className="flex items-center gap-2">
        <Link
          href={`/admin/brands/edit/${brand.id}`}
          title="Redaktə et"
          aria-label={`${brand.name} brendini redaktə et`}
          className="cursor-pointer flex size-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:text-gray-400"
        >
          <HiOutlinePencilSquare size={18} />
        </Link>

        <button
          type="button"
          title="Sil"
          aria-label={`${brand.name} brendini sil`}
          onClick={() => {
            console.log("Silinəcək brend:", brand.id);
          }}
          className="cursor-pointer flex size-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-red-500 hover:text-red-600 dark:border-gray-700 dark:text-gray-400"
        >
          <HiOutlineTrash size={18} />
        </button>
      </div>
    ),
  },
];
