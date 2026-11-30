"use client";

import { showToast } from "@/components/shared/toast";
import { useFavoritesStore } from "@/stores/favorites_store";
import { FiShare } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";

const FavoritesActionsComponent = () => {
  // Seçilmişlər səhifəsinin linkini kopyalayır
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Keçid kopyalandı!", window.location.href);
    } catch (error) {
      console.error("Link kopyalanarkən xəta baş verdi:", error);
    }
  };

  // Seçilmişlərin hamısını silir
  const handleClearFavorites = () => {
    useFavoritesStore.getState().clearFavorites();
  };

  // Əməliyyat düymələri üçün ortaq CSS class-ları
const classBtn =
  "flex items-center justify-start gap-2 text-sm sm:text-base font-medium cursor-pointer transition-colors duration-200 hover:text-(--logo-color-hover)";
  return (
    // Seçilmişlər əməliyyat paneli
    <div className="full-bleed border-y border-(--line-color) px-1 py-5 sm:py-7">
      <div className="main-container">
        <div className="flex flex-col items-stretch justify-between gap-5 sm:flex-row sm:items-center">

          {/* Bütün seçilmiş məhsulları səbətə əlavə etmək */}
          <button className="w-full rounded-4xl border border-(--logo-color) px-5 py-2 text-center text-sm font-semibold text-(--logo-color) transition-colors duration-300 hover:border-(--logo-color-hover) hover:text-(--logo-color-hover) sm:w-46 sm:py-2">
            Hamısını əlavə et
          </button>

          {/* Seçilmiş məhsullarla bağlı əlavə əməliyyatlar */}
          <div className="flex flex-col items-stretch gap-4 text-(--logo-color) sm:flex-row sm:items-center justify-start sm:gap-6">

            {/* Seçilmiş məhsulların paylaşılması */}
            <button className={classBtn} onClick={handleCopyLink}>
              <FiShare className="size-4 sm:size-4.5" />
              Seçilmişləri paylaşın
            </button>

            {/* Bütün seçilmiş məhsulların silinməsi */}
            <button className={classBtn} onClick={handleClearFavorites}>
              <MdDeleteOutline className="size-4 sm:size-4.5" />
              Hamısını təmizləyin
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default FavoritesActionsComponent;