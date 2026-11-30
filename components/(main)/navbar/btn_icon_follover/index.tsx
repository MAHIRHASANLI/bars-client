import CountBadgeComponent from "@/components/shared/count_badge_component";
import { useFavoritesStore } from "@/stores/favorites_store";
import Link from "next/link";
import { CiHeart } from "react-icons/ci";

const BtnIconFolloverComponent = () => {
  // Seçilmiş məhsulların ümumi sayını götürürük
  const totalQuantity = useFavoritesStore(
    (store) => store.favoritesDatas.length
  );

  return (
    <div className="relative max-[1000px]:hidden">
      <Link href="/favorites">
        <CiHeart className="size-5 cursor-pointer" />

        {/* Seçilmiş məhsulların sayını göstərən badge */}
        <CountBadgeComponent>{totalQuantity}</CountBadgeComponent>
      </Link>
    </div>
  );
};

export default BtnIconFolloverComponent;