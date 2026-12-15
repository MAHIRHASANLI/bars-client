import Link from "next/link";
import { HiOutlinePencilSquare, HiOutlineTrash } from "react-icons/hi2";

import { BranchType } from "@/types/links";
import { DataTableColumn } from "../../common/data_table_types";

export const branchesColumns: DataTableColumn<BranchType>[] = [
  {
    key: "name",
    title: "Filial",
    render: (branch) => (
      <div className="flex flex-col gap-1">
        <span className="font-medium text-gray-800 dark:text-white">
          {branch.name}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {branch.district}
        </span>
      </div>
    ),
  },
  {
    key: "address",
    title: "Ünvan",
    render: (branch) => (
      <span className="text-sm text-gray-600 dark:text-gray-300">
        {branch.address}
      </span>
    ),
  },
  {
    key: "phones",
    title: "Telefon",
    render: (branch) => (
      <span className="text-sm text-gray-600 dark:text-gray-300">
        {branch.phones}
      </span>
    ),
  },
  {
    key: "workingHours",
    title: "İş saatları",
    render: (branch) => (
      <span className="text-sm text-gray-600 dark:text-gray-300">
        {branch.workingHours}
      </span>
    ),
  },
  {
    key: "services",
    title: "Xidmətlər",
    render: (branch) => (
      <span className="text-sm text-gray-600 dark:text-gray-300">
        {branch.services.length} xidmət
      </span>
    ),
  },
  {
    key: "website",
    title: "Vebsayt",
    render: (branch) => (
      <a
        href={branch.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-(--logo-color) hover:underline"
      >
        Sayta keçid
      </a>
    ),
  },
  {
    key: "actions",
    title: "Əməliyyatlar",
    render: (branch) => (
      <div className="flex items-center gap-2">
        <Link
          href={`/admin/branches/edit/${branch.id}`}
          title="Redaktə et"
          aria-label={`${branch.name} filialını redaktə et`}
          className="flex size-9 cursor-pointer items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:text-gray-400"
        >
          <HiOutlinePencilSquare size={18} />
        </Link>

        <button
          type="button"
          title="Sil"
          aria-label={`${branch.name} filialını sil`}
          onClick={() => {
            console.log("Silinəcək filial:", branch.id);
          }}
          className="flex size-9 cursor-pointer items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-red-500 hover:text-red-600 dark:border-gray-700 dark:text-gray-400"
        >
          <HiOutlineTrash size={18} />
        </button>
      </div>
    ),
  },
];
