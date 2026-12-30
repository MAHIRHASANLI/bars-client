"use client";
import EmptyFavoritesComponent from "../empty_favorites_component";
import FavoriteProductCardComponent from "../favorite_card_component";
import { useFavoritesStore } from "@/stores/favorites_store";
import FavoritesActionsComponent from "../favorites_actions_componen";

const FavoritesListComponent = () => {
  const favoriteDatas = useFavoritesStore((store) => store.favoritesDatas);

  // Seçilmişlər boşdursa, boş siyahı komponentini göstər
  if (favoriteDatas.length === 0) {
    return <EmptyFavoritesComponent />;
  }
  return (
    <>
      {/* Seçilmiş məhsullar üçün əməliyyat düymələri */}
      <FavoritesActionsComponent />
      {/* Seçilmiş siyahı komponentini göstər */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 py-8">
        {favoriteDatas.map((cardItem) => ( 
          <FavoriteProductCardComponent cardItem={cardItem} key={cardItem.id} />
          ))}
      </div>
    </>
  );
};

export default FavoritesListComponent;
