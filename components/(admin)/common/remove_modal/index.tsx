"use client";

import PrimaryButton from "@/components/shared/buttons/primary_button";
import SecondaryButton from "@/components/shared/buttons/secondary_btn";
import ModalComponent from "@/components/shared/modal/modal_component";
import { showToast } from "@/components/shared/toast";

interface RemoveModalProps {
  onClose: () => void;
}

interface RemoveModalProps {
  title: string;
  description: string;
  onClose: () => void;
  onConfirm: () => void;
}

const RemoveModalComponent = ({ title, description, onClose, onConfirm }: RemoveModalProps) => (
  <ModalComponent handleCloseModal={onClose}>
    <div className="flex flex-col gap-5 p-5">
      <div className="flex flex-col gap-2">
        <h3 className="text-center text-xl font-semibold">{title}</h3>
        <p className="text-center text-sm text-(--text-secondary)">{description}</p>
      </div>

      <PrimaryButton onClick={onClose}>Ləğv et</PrimaryButton>
      <SecondaryButton onClick={onConfirm}>Bəli, sil</SecondaryButton>
    </div>
  </ModalComponent>
);

export default RemoveModalComponent;
