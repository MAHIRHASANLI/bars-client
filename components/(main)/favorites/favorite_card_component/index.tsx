import Image from "next/image";
import Link from "next/link";
import { MdDeleteOutline } from "react-icons/md";
import PrimaryButton from "@/components/shared/buttons/primary_button";
import { showToast } from "@/components/shared/toast";
import { useBasketStore } from "@/stores/basket_store";
import { useFavoritesStore } from "@/stores/favorites_store";
import { ProductCard } from "@/types/product";
import { formatPrice } from "@/utils/format_price_component";
import { getImageUrl } from "@/utils/image_url";
import { getPrice } from "@/utils/get_price";
import { truncateLines } from "@/utils/truncate_lines";

const FavoriteProductCardComponent = ({ cardItem }: { cardItem: ProductCard }) => {
  const { hasDiscount, currentPrice } = getPrice(cardItem);
  const savedAmount = cardItem.price - currentPrice;
  const productHref = `/product/${cardItem.slug}`;

  const addBasketItem = useBasketStore((store) => store.addBasketItem);
  const basketDatas = useBasketStore((store) => store.basketDatas);
  const removeFavoriteItem = useFavoritesStore((store) => store.removeFavoriteItem);

  function handleAddBasket() {
    if (basketDatas.some((item) => item.id === cardItem.id)) {
      showToast("Məhsul artıq səbətdədir", undefined, "error");
      return;
    }

    addBasketItem(cardItem);
    showToast("Məhsul səbətə əlavə edildi");
  }

  return (
    <div className="relative flex h-full min-h-98 w-full flex-col items-center bg-white py-4 max-[800px]:min-h-0">
      <Link href={productHref} target="_blank" className="relative py-6 max-[800px]:py-4">
        <Image
          src={getImageUrl(cardItem.mainImage?.imageUrl ?? "/no-image.png")}
          alt={cardItem.mainImage?.altText || cardItem.title}
          width={256}
          height={240}
          className="mx-auto h-60 w-64 object-contain transition-transform duration-300 hover:scale-104 max-[800px]:h-40 max-[800px]:w-44"
        />
      </Link>

      {cardItem.badge && (
        <span className="mb-2 text-xs font-semibold uppercase tracking-widest text-(--logo-color)">
          {cardItem.badge}
        </span>
      )}

      <h3 className="mb-1 w-full text-center text-2xl font-semibold leading-tight text-[#1d1d1f] hover:underline max-[1000px]:text-xl">
        <Link href={productHref} target="_blank">{truncateLines(cardItem.title, 1)}</Link>
      </h3>

      <p className="line-clamp-2 min-h-[2.4em] w-full text-center text-sm leading-[1.2] text-(--secondary-color) max-[1000px]:text-xs">
        {truncateLines(cardItem.subtitle, 2)}
      </p>

      <div className="mt-auto w-full pt-2 text-center">
        <div className="h-6 text-lg leading-[1.2] text-(--secondary-color) max-[800px]:-mt-1 max-[800px]:h-4 max-[800px]:text-xs">
          {hasDiscount && (
            <span className="line-through">{formatPrice(cardItem.price)} ₼</span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-1 text-base font-bold leading-[1.2] max-[800px]:text-xs">
          <span className="text-(--logo-color)">{formatPrice(currentPrice)} ₼</span>
          {hasDiscount && (
            <span className="text-xs text-(--color-tone-orange)">
              -{formatPrice(savedAmount)} ₼
            </span>
          )}
        </div>

        <div className="m-auto mt-7 w-full max-w-46 max-[800px]:mt-4">
          <PrimaryButton type="button" onClick={handleAddBasket}>
            Səbətə
          </PrimaryButton>
        </div>
      </div>

      <button
        type="button"
        onClick={() => removeFavoriteItem(cardItem.id)}
        aria-label="Seçilmişlərdən sil"
        className="absolute right-2 top-2 z-10 cursor-pointer text-(--secondary-color) hover:text-(--color-tone-red)"
      >
        <MdDeleteOutline size={20} />
      </button>
    </div>
  );
};

export default FavoriteProductCardComponent;