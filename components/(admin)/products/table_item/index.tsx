import { ProductType } from "@/types/links";
import { formatDate } from "@/utils/format_date";
import { formatPrice } from "@/utils/format_price_component";
import Image from "next/image";
import { HiOutlinePencilSquare, HiOutlineTrash } from "react-icons/hi2";
import img from "@/images/isupport-first-section1.webp";
import { useState } from "react";
import RemoveModalComponent from "../remove_modal";
type TableItemComponentProps = {
  product: ProductType;
};

const TableItemComponent = ({ product }: TableItemComponentProps) => {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const isPublished = product.isPublished;

  const hasDiscount =
    product.discountPrice != null &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price;

  return (
    <tr className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/30">
      {/* Şəkil */}
      <td className="px-5 py-2">
        <div className="size-14 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
          {/* {product.productImages?.[0]?.imageUrl ? ( */}
            <Image
              //   src={product.productImages[0].imageUrl}
              src={img}
              alt={product.title}
              className="size-full object-cover"
            />
          {/* ) : (
            <div className="flex size-full items-center justify-center text-xs text-gray-400">
              Şəkil yoxdur
            </div>
          )} */}
        </div>
      </td>

      {/* Məhsul */}
      <td className="px-5 py-4">
        <div className="flex min-w-40 flex-col gap-1">
          <span className="text-sm font-semibold text-[#1d2939] dark:text-white">
            {product.title}
          </span>

          <span className="line-clamp-1 text-xs text-gray-500 dark:text-gray-400">
            {product.subtitle}
          </span>
        </div>
      </td>

      {/* Tarix */}
      <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-500 dark:text-gray-400">
        {formatDate(product.createdAt)}
      </td>

      {/* Qiymət */}
      <td className="whitespace-nowrap px-5 py-4">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-[#1d2939] dark:text-white">
            {formatPrice(hasDiscount ? product.discountPrice! : product.price)} azn
          </span>

          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
      </td>

      {/* Kateqoriya */}
      <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-500 dark:text-gray-400">
        {product.productCategory?.title ?? "Kateqoriyasız"}
      </td>

      {/* Status */}
      <td className="px-5 py-4">
        <span
          className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
            isPublished
              ? "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
              : "bg-yellow-50 text-yellow-600 dark:bg-yellow-500/10 dark:text-yellow-400"
          }`}
        >
          {isPublished ? "Dərc olunub" : "Qaralama"}
        </span>
      </td>

      {/* Əməliyyatlar */}
      <td className="px-5 py-4 text-right">
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            aria-label="Məhsulu redaktə et"
            title="Redaktə et"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10 cursor-pointer"
          >
            <HiOutlinePencilSquare size={18} />
          </button>

          <button
            type="button"
            aria-label="Məhsulu sil"
            title="Sil"
            onClick={()=>setIsOpenModal(true)}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 cursor-pointer"
          >
            <HiOutlineTrash size={18} />
          </button>
        </div>
      </td>
      {isOpenModal&& <RemoveModalComponent onClose={()=>setIsOpenModal(false)}/>}
    </tr>
  );
};

export default TableItemComponent;
