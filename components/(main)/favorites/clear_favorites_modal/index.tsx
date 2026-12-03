"use client";

import PrimaryButton from "@/components/shared/buttons/primary_button";
import SecondaryButton from "@/components/shared/buttons/secondary_btn";
import ModalComponent from "@/components/shared/modal/modal_component";
import { showToast } from "@/components/shared/toast";
import { useFavoritesStore } from "@/stores/favorites_store";

interface ClearFavoritesModalProps {
  onClose: () => void;
}

const ClearFavoritesModalComponent = ({
  onClose,
}: ClearFavoritesModalProps) => {
  // Təsdiqləndikdə bütün favoritləri silir
  const handleConfirm = () => {
    useFavoritesStore.getState().clearFavorites();

    onClose();

    showToast(
      "Seçilmişlər siyahısı təmizləndi",
      undefined,
      "success"
    );
  };

  return (
    <ModalComponent handleCloseModal={onClose}>
      <div className="flex flex-col gap-5 p-5 ">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-semibold text-center">
            Seçilmişlər siyahısını təmizləyin
          </h3>

          <p className="text-sm text-(--text-secondary) text-center">
            Bütün seçilmiş məhsulları siyahıdan silmək istədiyinizə
            əminsiniz? Bu əməliyyat bütün məhsulları siləcək.
          </p>
        </div>

          <PrimaryButton onClick={onClose}>
            Ləğv et
          </PrimaryButton>

          <SecondaryButton onClick={handleConfirm}>
            Bəli, təmizlə
          </SecondaryButton>
      </div>
    </ModalComponent>
  );
};

export default ClearFavoritesModalComponent;