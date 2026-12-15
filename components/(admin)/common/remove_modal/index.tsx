"use client";

import PrimaryButton from "@/components/shared/buttons/primary_button";
import SecondaryButton from "@/components/shared/buttons/secondary_btn";
import ModalComponent from "@/components/shared/modal/modal_component";
import { showToast } from "@/components/shared/toast";

interface RemoveModalProps {
  onClose: () => void;
}

const RemoveModalComponent = ({ onClose }: RemoveModalProps) => {
  // Təsdiqləndikdə bütün favoritləri silir
  const handleConfirm = () => {
    onClose();

    showToast("Seçilmişlər siyahısı təmizləndi", undefined, "success");
  };

  return (
    <ModalComponent handleCloseModal={onClose}>
      <div className="flex flex-col gap-5 p-5">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-semibold text-center">
            Məhsulu silmək istəyirsiniz?
          </h3>

          <p className="text-sm text-(--text-secondary) text-center">
            Bu məhsulu siyahıdan silmək istədiyinizə əminsiniz? Bu əməliyyatı
            geri qaytarmaq mümkün olmayacaq.
          </p>
        </div>

        <PrimaryButton onClick={onClose}>Ləğv et</PrimaryButton>

        <SecondaryButton onClick={handleConfirm}>Bəli, sil</SecondaryButton>
      </div>  
    </ModalComponent>
  );
};

export default RemoveModalComponent;
