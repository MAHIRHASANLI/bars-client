"use client";

import { showToast } from "@/components/shared/toast";
import { useBasketStore } from "@/stores/basket_store";
import { useFavoritesStore } from "@/stores/favorites_store";
import { useState } from "react";
import { FiShare } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import ClearFavoritesModalComponent from "../clear_favorites_modal";

const FavoritesActionsComponent = () => {
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);

  // Seçilmişlər səhifəsinin linkini kopyalayır
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);

      showToast("Keçid kopyalandı!", window.location.href, "success");
    } catch (error) {
      console.error("Link kopyalanarkən xəta baş verdi:", error);

      showToast("Link kopyalanarkən xəta baş verdi", undefined, "error");
    }
  };

  // Bütün seçilmişləri silmək üçün modal açır
  const handleClearFavorites = () => {
    setIsClearModalOpen(true);
  };

  // Bütün favorit məhsulları səbətə əlavə edir
  const handleAddAllToBasket = () => {
    const { favoritesDatas } = useFavoritesStore.getState();

    const { basketDatas, addBasketItem } = useBasketStore.getState();

    // Favorit siyahısı boşdursa əməliyyatı dayandırır
    if (favoritesDatas.length === 0) {
      showToast("Seçilmişlər siyahısı boşdur", undefined, "info");
      return;
    }

    // Səbətdəki məhsulların ID-lərini Set daxilində saxlayır
    const basketIds = new Set(basketDatas.map((item) => item.id));

    let addedCount = 0;

    favoritesDatas.forEach((item) => {
      // Məhsul səbətdə yoxdursa əlavə edir
      if (!basketIds.has(item.id)) {
        addBasketItem(item);

        // Eyni məhsulun təkrar əlavə edilməsinin qarşısını alır
        basketIds.add(item.id);

        addedCount++;
      }
    });

    // Əməliyyatın nəticəsinə uyğun bildiriş göstərir
    if (addedCount > 0) {
      showToast(
        `${addedCount} məhsul səbətə əlavə edildi`,
        undefined,
        "success",
      );
    } else {
      showToast("Bütün seçilmiş məhsullar artıq səbətdədir", undefined, "error");
    }
  };

  // Əməliyyat düymələrinin ortaq CSS class-ları
  const actionButtonClass =
    "flex items-center justify-start gap-2 text-sm font-medium cursor-pointer transition-colors duration-200 hover:text-(--logo-color-hover) sm:text-base";

  return (
    <div className="full-bleed border-y border-(--line-color) px-1 py-5 sm:py-7">
      <div className="main-container">
        <div className="flex flex-col items-stretch justify-between gap-5 sm:flex-row sm:items-center">
          {/* Bütün seçilmiş məhsulları səbətə əlavə edir */}
          <button
            type="button"
            onClick={handleAddAllToBasket}
            className="w-full cursor-pointer rounded-4xl border border-(--logo-color) px-5 py-2 text-center text-sm font-semibold text-(--logo-color) transition-colors duration-300 hover:border-(--logo-color-hover) hover:text-(--logo-color-hover) sm:w-46"
          >
            Hamısını əlavə et
          </button>

          {/* Əlavə əməliyyatlar */}
          <div className="flex flex-col items-stretch justify-start gap-4 text-(--logo-color) sm:flex-row sm:items-center sm:gap-6">
            {/* Seçilmişləri paylaşır */}
            <button
              type="button"
              className={actionButtonClass}
              onClick={handleCopyLink}
            >
              <FiShare className="size-4 sm:size-4.5" />
              Seçilmişləri paylaşın
            </button>

            {/* Bütün seçilmişləri təmizləyir */}
            <button
              type="button"
              className={actionButtonClass}
              onClick={handleClearFavorites}
            >
              <MdDeleteOutline className="size-4 sm:size-4.5" />
              Hamısını təmizləyin
            </button>
          </div>
        </div>
      </div>

      {/* Təmizləmə təsdiq modalı */}
      {isClearModalOpen && (
        <ClearFavoritesModalComponent
          onClose={() => setIsClearModalOpen(false)}
        />
      )}
    </div>
  );
};

export default FavoritesActionsComponent;
