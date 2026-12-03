import PrimaryButton from "@/components/shared/buttons/primary_button";
import { showToast } from "@/components/shared/toast";
import { useBasketStore } from "@/stores/basket_store";
import { FavoriteItemType, useFavoritesStore } from "@/stores/favorites_store";
import { formatPrice } from "@/utils/format_price_component";
import { truncateLines } from "@/utils/truncate_lines";
import Image from "next/image";
import { MdDeleteOutline } from "react-icons/md";

const FavoriteProductCardComponent = ({
  cardItem,
}: {
  cardItem: FavoriteItemType;
}) => {
  //TODO Endirimin olub-olmadığını yoxlayırıq.
  const hasDiscount =
    typeof cardItem.oldPrice === "number" && cardItem.oldPrice > cardItem.price;

  //TODO Qənaət olunan məbləğ.
  const savedAmount = hasDiscount ? cardItem.oldPrice! - cardItem.price : 0;

  //TODO Məhsulu Secilmislerden sil
  function handleRemoveFavorite() {
    // if (confirm("Məhsul seçilmişlərdən silinsin?")) {
      // Silmə əməliyyatını həyata keçiirirk
      useFavoritesStore.getState().removeFavoriteItem(cardItem.id);
    // }
  }
  // TODO Mehsulu sebete elave et
  const addBasketItem = useBasketStore((store) => store.addBasketItem);
  const basketDatas = useBasketStore((store) => store.basketDatas);
  function handleAddBasket() {
    const isInBasket = basketDatas.find(
      (basketItem) => basketItem.id === cardItem.id,
    );
    if (isInBasket) showToast("Məhsul səbətə əlavə edilib", undefined, "error");
    else {
      addBasketItem(cardItem);
      showToast("Məhsul səbətə əlavə edildi", undefined, "success");
    }
  }
  return (
    <div className="relative flex h-full min-h-98 w-full flex-col items-center bg-white px-0 py-4 duration-300 max-[800px]:min-h-0">
      <div className="relative py-6 max-[800px]:py-4">
        <Image
          src={cardItem.imgUrls[0]}
          alt={cardItem.title}
          className="mx-auto h-60 w-64 object-contain transition-transform duration-300 hover:scale-104 max-[800px]:h-40 max-[800px]:w-44"
        />
      </div>

      {/* Badge */}
      {cardItem.badge && (
        <span className="mb-2 text-xs font-semibold uppercase tracking-widest text-(--logo-color)">
          {cardItem.badge}
        </span>
      )}

      {/* Başlıq */}
      <h3 className="mx-0 mb-1 w-full cursor-pointer px-0 text-center text-2xl font-semibold leading-tight text-[#1d1d1f] hover:underline max-[1000px]:text-xl">
        {truncateLines(cardItem.title, 1)}
      </h3>

      {/* Alt başlıq: kartın tam eni, maksimum 2 sətir */}
      <p className="truncate-text mx-0 mb-0 min-h-[2.4em] w-full px-0 text-center text-sm leading-[1.2] text-(--secondary-color) line-clamp-2 max-[1000px]:text-xs">
        {truncateLines(cardItem.subtitle, 2)}
      </p>

      {/* Qiymət + düymə: həmişə kartın dibində */}
      <div className="mt-auto w-full px-0 pt-2 text-center">
        {/* Köhnə qiymət üçün həmişə eyni hündürlük */}
        <div className="h-6 text-lg leading-[1.2] text-(--secondary-color) max-[800px]:h-4 max-[800px]:-mt-1 max-[800px]:text-xs">
          {hasDiscount ? (
            <>
              <span className="sr-only">
                Köhnə qiymət: {formatPrice(cardItem.oldPrice!)} ₼
              </span>
              <span className="line-through" aria-hidden="true">
                {formatPrice(cardItem.oldPrice!)} ₼
              </span>
            </>
          ) : null}
        </div>

        {/* Cari qiymət: sığmasa növbəti sətrə düşür */}
        <div className="flex flex-wrap items-center justify-center gap-x-1 text-base font-bold leading-[1.2] max-[800px]:text-xs">
          <span className="text-(--logo-color)">
            {formatPrice(cardItem.price)} ₼
          </span>

          {hasDiscount && (
            <span className="text-xs text-(--color-tone-orange)">
              -{formatPrice(savedAmount)} ₼
            </span>
          )}
        </div>

        {/* Almaq ve sebete düyməsi */}
        <div className="mt-7 w-full text-center max-[800px]:mt-4 max-w-46 m-auto">
          <PrimaryButton type="button" onClick={handleAddBasket}>
            Səbətə
          </PrimaryButton>
        </div>
      </div>

      <button
        onClick={handleRemoveFavorite}
        className="absolute right-2 top-2 z-10 flex items-start gap-3  text-(--secondary-color) hover:text-(--logo-color) transition-2 cursor-pointer "
      >
        <MdDeleteOutline size="20" />
      </button>
    </div>
  );
};

export default FavoriteProductCardComponent;
