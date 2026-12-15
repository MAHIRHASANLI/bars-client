import Link from "next/link";
import { HiOutlinePencilSquare, HiOutlineTrash } from "react-icons/hi2";
import { DataTableColumn } from "../../common/data_table_types";

export type PartnerType = {
  id: number;
  name: string;
  slug: string;
  legalName: string | null;
  logoUrl: string | null;
  websiteUrl: string | null;
  country: string | null;
  isPublished: boolean;
  order: number;
};

export const partnerColumns: DataTableColumn<PartnerType>[] = [
  {
    key: "order",
    title: "Sıra",
    render: (partner) => (
      <span className="text-sm text-gray-600 dark:text-gray-300">
        {partner.order}
      </span>
    ),
  },
  {
    key: "name",
    title: "Tərəfdaş",
    render: (partner) => (
      <div className="flex flex-col gap-1">
        <span className="font-medium text-gray-800 dark:text-white">
          {partner.name}
        </span>
        {partner.legalName && (
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {partner.legalName}
          </span>
        )}
      </div>
    ),
  },
  {
    key: "slug",
    title: "Slug",
    render: (partner) => (
      <span className="text-sm text-gray-500 dark:text-gray-400">
        {partner.slug}
      </span>
    ),
  },


  {
    key: "status",
    title: "Status",
    render: (partner) => (
      <span
        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
          partner.isPublished
            ? "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400"
            : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
        }`}
      >
        {partner.isPublished ? "Yayımlanıb" : "Qaralama"}
      </span>
    ),
  },
  {
    key: "actions",
    title: "Əməliyyatlar",
    render: (partner) => (
      <div className="flex items-center gap-2">
        <Link
          href={`/admin/partners/edit/${partner.id}`}
          title="Redaktə et"
          aria-label={`${partner.name} tərəfdaşını redaktə et`}
          className="flex size-9 cursor-pointer items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:text-gray-400"
        >
          <HiOutlinePencilSquare size={18} />
        </Link>

        <button
          type="button"
          title="Sil"
          aria-label={`${partner.name} tərəfdaşını sil`}
          onClick={() => {
            console.log("Silinəcək tərəfdaş:", partner.id);
          }}
          className="flex size-9 cursor-pointer items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-red-500 hover:text-red-600 dark:border-gray-700 dark:text-gray-400"
        >
          <HiOutlineTrash size={18} />
        </button>
      </div>
    ),
  },
];
