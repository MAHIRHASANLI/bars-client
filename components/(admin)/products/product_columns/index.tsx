
import Image from "next/image";
import { HiOutlinePencilSquare, HiOutlineTrash } from "react-icons/hi2";
import { DataTableColumn } from "../../common/data_table_types";
import img from "@/images/korrektor-temiri-img.jpg";
import { formatPrice } from "@/utils/format_price_component";
import Link from "next/link";
import {  formatDateDots } from "@/utils/format_date";
import { ProductAdminListItemDto } from "@/types/product";
export const productColumns: DataTableColumn<ProductAdminListItemDto>[] = [
{
  key: "image",
  title: "Şəkil",
  render: (product) => (
    <div className="group relative size-12">
      {/* Kiçik şəkil */}
      <div className="relative size-12 overflow-hidden rounded-lg border border-gray-100 transition-all duration-300 group-hover:border-green-300 group-hover:shadow-md dark:border-gray-800">
        <Image
          src={img}
          alt={product.title}
          fill
          sizes="48px"
          className="object-cover"
        />
      </div>

      {/* Böyük preview (hover olanda görünür) */}
      <div className="pointer-events-none invisible absolute left-14 top-1/2 z-50 size-56 -translate-y-1/2 scale-90 overflow-hidden rounded-xl border border-gray-200 bg-white opacity-0 shadow-2xl transition-all duration-300 group-hover:visible group-hover:scale-100 group-hover:opacity-100 dark:border-gray-700 dark:bg-gray-900">
        <Image
          src={img}
          alt={product.title}
          fill
          sizes="224px"
          className="object-contain p-1"
        />
      </div>
    </div>
  ),
},
  {
    key: "title",
    title: "Məhsul",
    render: (product) => (
      <div className="flex flex-col gap-1">
        <span className="font-medium text-gray-800 dark:text-white">
          {product.title}
        </span>
        {/* <span className="text-xs text-gray-500">
          {product.subtitle}
        </span> */}
      </div>
    ),
  },
  {
    key: "date",
    title: "Tarix",
    render: (product) => (
      <span className="text-sm text-gray-500">{formatDateDots(product.createdAt)}</span>
    ),
  },
  {
    key: "price",
    title: "Qiymət",
    render: (product) => (
      <span className="font-medium text-gray-800 dark:text-white">
        {formatPrice(product.price)} ₼
      </span>
    ),
  },
  // {
  //   key: "category",
  //   title: "Kateqoriya",
  //   render: (product) => (
  //     <span className="text-gray-600 dark:text-gray-300">
  //       {product.productCategory?.title ?? "—"}
  //     </span>
  //   ),
  // },
  {
    key: "status",
    title: "Status",
    render: () => (
      <span className="inline-flex rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
        Aktiv
      </span>
    ),
  },
  {
    key: "actions",
    title: "Əməliyyatlar",
    render: (product) => (
         <div className="flex items-center gap-2">
        <Link
          href={`/admin/products/${product.id}`}
          title="Redaktə et"
          aria-label={`${product.title} brendini redaktə et`}
          className="cursor-pointer flex size-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:text-gray-400"
        >
          <HiOutlinePencilSquare size={18} />
        </Link>

        <button
          type="button"
          title="Sil"
          aria-label={`${product.title} brendini sil`}
          onClick={() => {
            console.log("Silinəcək brend:", product.id);
          }}
          className="cursor-pointer flex size-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-red-500 hover:text-red-600 dark:border-gray-700 dark:text-gray-400"
        >
          <HiOutlineTrash size={18} />
        </button>
      </div>
    ),
  },
];
