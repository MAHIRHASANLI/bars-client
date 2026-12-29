import Image from "next/image";
import Link from "next/link";
import { HiOutlinePencilSquare, HiOutlineTrash } from "react-icons/hi2";
import { DataTableColumn } from "../../common/data_table_types";
import fallbackImg from "@/images/korrektor-temiri-img.jpg";
import { formatPrice } from "@/utils/format_price_component";
import { formatDateDots } from "@/utils/format_date";
import { ProductAdminListItemDtoType } from "@/types/product";
import { getImageUrl } from "@/utils/image_url";

const cell = "text-xs text-(--secondary-color)";
const cellStrong = "text-xs font-medium text-gray-800 dark:text-white";
const badge = "inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium";
const actionBtn =
  "flex size-8 cursor-pointer items-center justify-center rounded-lg border border-(--line-color) text-(--secondary-color) transition dark:border-gray-700";

export const getProductColumns = (
  onDelete: (product: ProductAdminListItemDtoType) => void,
): DataTableColumn<ProductAdminListItemDtoType>[] => [
  {
    key: "image",
    title: "Şəkil",
    render: (product) => {
      // /uploads/... yolunun əvvəlinə API ünvanı əlavə olunur
      const src = product.imageUrl
        ? getImageUrl(product.imageUrl)
        : fallbackImg;
      return (
        <div className="group relative size-10">
          <div className="relative size-10 overflow-hidden rounded-lg border border-(--line-color) bg-(--img-bg-color) transition group-hover:border-(--logo-color) group-hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
            <Image
              src={src}
              alt={product.title}
              fill
              unoptimized
              sizes="40px"
              className="object-cover"
            />
          </div>

          <div className="pointer-events-none invisible absolute left-12 top-1/2 z-50 size-56 -translate-y-1/2 scale-90 overflow-hidden rounded-xl border border-(--line-color) bg-white opacity-0 shadow-2xl transition-all duration-300 group-hover:visible group-hover:scale-100 group-hover:opacity-100 dark:border-gray-700 dark:bg-gray-900">
            <Image
              src={src}
              alt=""
              fill
              unoptimized
              sizes="224px"
              className="object-contain p-1"
            />
          </div>
        </div>
      );
    },
  },
  {
    key: "title",
    title: "Məhsul",
    render: (product) => <span className={cellStrong}>{product.title}</span>,
  },
  {
    key: "category",
    title: "Kateqoriya",
    render: (product) => <span className={cell}>{product.categoryName}</span>,
  },
  {
    key: "price",
    title: "Qiymət ₼",
    render: (product) =>
      product.discountPrice != null ? (
        <div className="flex flex-col">
          <span className="text-xs font-medium text-(--color-tone-green)">
            {formatPrice(product.discountPrice)}
          </span>
          <span className="text-[11px] text-(--color-tone-neutral) line-through">
            {formatPrice(product.price)}
          </span>
        </div>
      ) : (
        <span className={cellStrong}>{formatPrice(product.price)}</span>
      ),
  },
  {
    key: "stock",
    title: "Anbar",
    render: (product) => (
      <span
        className={
          product.stockQuantity > 0
            ? cell
            : "text-xs text-(--color-tone-orange)"
        }
      >
        {product.stockQuantity > 0 ? product.stockQuantity : "Bitib"}
      </span>
    ),
  },
  {
    key: "order",
    title: "Sıra",
    render: (product) => <span className={cell}>{product.order}</span>,
  },
  {
    key: "date",
    title: "Tarix",
    render: (product) => (
      <span className={cell}>{formatDateDots(product.createdAt)}</span>
    ),
  },
  {
    key: "status",
    title: "Status",
    render: (product) => (
      <span
        className={`${badge} ${
          product.isPublished
            ? "bg-(--color-tone-green)/10 text-(--color-tone-green)"
            : "bg-(--color-tone-neutral)/10 text-(--color-tone-neutral)"
        }`}
      >
        {product.isPublished ? "Aktiv" : "Deaktiv"}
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
          aria-label={`${product.title} məhsulunu redaktə et`}
          className={`${actionBtn} hover:border-(--logo-color) hover:text-(--logo-color)`}
        >
          <HiOutlinePencilSquare size={16} />
        </Link>

        <button
          type="button"
          title="Sil"
          aria-label={`${product.title} məhsulunu sil`}
          onClick={() => onDelete(product)}
          className={`${actionBtn} hover:border-(--color-tone-red) hover:text-(--color-tone-red)`}
        >
          <HiOutlineTrash size={16} />
        </button>
      </div>
    ),
  },
];
