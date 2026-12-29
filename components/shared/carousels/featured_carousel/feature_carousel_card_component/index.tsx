import Image from "next/image";
import LikeButtonComponent from "@/components/shared/buttons/btn_like";
import PrimaryButton from "@/components/shared/buttons/primary_button";
import BtnBasketIconComponent from "../../../buttons/btn_basket";
import { ProductCard } from "@/types/product";
import { formatPrice } from "@/utils/format_price_component";
import { truncateLines } from "@/utils/truncate_lines";
import { getImageUrl } from "@/utils/image_url";

const FeaturedCardComponent = ({ item }: { item: ProductCard }) => {
  // Endirimin olub-olmadığını yoxlayırıq.
  const hasDiscount =
    item.discountPrice != null &&
    item.discountPrice > 0 &&
    item.discountPrice < item.price;

  // Müştərinin ödəyəcəyi qiymət.
  const currentPrice = hasDiscount ? item.discountPrice! : item.price;

  // Qənaət olunan məbləğ.
  const savedAmount = item.price - currentPrice;

  // Məhsul səhifəsinin URL-i.
  const productHref = `/product/${item.slug}`;
console.log("img: ", item.mainImage)
  return (
    <div className="relative flex h-full min-h-98 flex-col items-center bg-white px-0 py-4 duration-300 max-[800px]:min-h-0">
      <div className="relative py-6 max-[800px]:py-4">
        <Image
         src={getImageUrl(item.mainImage?.imageUrl ?? "/no-image.png")}
          alt={item.mainImage?.altText || item.title}
          width={256}
          height={240}
          className="mx-auto h-60 w-64 object-contain transition-transform duration-300 hover:scale-104 max-[800px]:h-40 max-[800px]:w-44"
        />
      </div>

      {/* Badge */}
      {item.badge && (
        <span className="mb-2 text-xs font-semibold uppercase tracking-widest text-(--logo-color)">
          {item.badge}
        </span>
      )}

      {/* Başlıq */}
      <h3 className="mx-0 mb-1 w-full cursor-pointer px-0 text-center text-2xl font-semibold leading-tight text-[#1d1d1f] hover:underline max-[1000px]:text-xl">
        {truncateLines(item.title, 1)}
      </h3>

      {/* Alt başlıq */}
      <p className="truncate-text mx-0 mb-0 min-h-[2.4em] w-full px-0 text-center text-sm leading-[1.2] text-(--secondary-color) line-clamp-2 max-[1000px]:text-xs">
        {truncateLines(item.subtitle, 2)}
      </p>

      {/* Qiymət + düymə */}
      <div className="mt-auto w-full px-0 pt-2 text-center">
        <div className="h-6 text-lg leading-[1.2] text-(--secondary-color) max-[800px]:-mt-1 max-[800px]:h-4 max-[800px]:text-xs">
          {hasDiscount && (
            <>
              <span className="sr-only">
                Köhnə qiymət: {formatPrice(item.price)} ₼
              </span>
              <span className="line-through" aria-hidden="true">
                {formatPrice(item.price)} ₼
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-1 text-base font-bold leading-[1.2] max-[800px]:text-xs">
          <span className="text-(--logo-color)">
            {formatPrice(currentPrice)} ₼
          </span>

          {hasDiscount && (
            <span className="text-xs text-(--color-tone-orange)">
              -{formatPrice(savedAmount)} ₼
            </span>
          )}
        </div>

        <div className="m-auto mt-7 w-full max-w-46 text-center max-[800px]:mt-4">
          <PrimaryButton href={productHref}>Baxmaq</PrimaryButton>
        </div>
      </div>

      <div className="absolute right-2 top-2 z-10 flex items-start gap-3">
        <LikeButtonComponent item={item} />
        <BtnBasketIconComponent product={item} />
      </div>
    </div>
  );
};

export default FeaturedCardComponent;