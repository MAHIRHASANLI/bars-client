"use client";

import { CiHeart } from "react-icons/ci";
import { IoMdHeart } from "react-icons/io";
import { showToast } from "../../toast";
import { FavoriteItemType, useFavoritesStore } from "@/stores/favorites_store";

const LikeButtonComponent = ({ item }: { item?: FavoriteItemType }) => {
  // Zustand store-dan seçilmiş məhsulları və əlavə/silmə funksiyasını götürürük
  const favoritesDatas = useFavoritesStore((state) => state.favoritesDatas);

  const addFavoriteItem = useFavoritesStore((state) => state.addFavoriteItem);

  // Məhsulun seçilmişlər siyahısında olub-olmadığını yoxlayırıq
  const isLiked = item && favoritesDatas.some((favorite) => favorite.id === item.id);

  // Məhsulu seçilmişlərə əlavə edir və ya siyahıdan çıxarır
  const handleLike = () => {
    if (!item) return;
    addFavoriteItem(item);
    if (!isLiked) {
      showToast(
        "Məhsul seçilmişlər siyahısına əlavə edildi",
        "Seçilmişlər səhifəsinə baxmaq üçün <a href=\"/favorites\" class=\"underline\">bura</a> klikləyin",
        "success",
      );
    } else showToast("Məhsul seçilmişlər siyahısından çıxarıldı.");
  };

  return (
    <button
      type="button"
      onClick={handleLike}
      aria-label={isLiked ? "Bəyənməni geri götür" : "Bəyən"}
      aria-pressed={isLiked}
    >
      {isLiked ? (
        <IoMdHeart className="size-6 max-[1000px]:size-4 text-(--logo-color) cursor-pointer transition-colors duration-200" />
      ) : (
        <CiHeart className="size-6 max-[1000px]:size-4 text-(--secondary-color) hover:text-(--logo-color) cursor-pointer transition-colors duration-200" />
      )}
    </button>
  );
};

export default LikeButtonComponent;
