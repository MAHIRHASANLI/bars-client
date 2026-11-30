"use client";

import { useCallback, useState } from "react";
import { MdDeleteOutline } from "react-icons/md";
import ModalComponent from "@/components/shared/modal/modal_component";

const DeleteFavoriteComponent = ({
  handleDelete,
}: {
  handleDelete: () => void;
}) => {
  const [isOpenModal, setIsOpenModal] = useState(false);

  // Modalı açır
  const handleOpenModal = () => setIsOpenModal(true);

  // Modalı bağlayır
  const handleCloseModal = useCallback(() => {
    setIsOpenModal(false);
  }, []);

  // Silmə əməliyyatını icra edir
  const handleConfirmDelete = () => {
    handleDelete();
    handleCloseModal();
  };

  return (
    <>
      {/* Favorit məhsulunu silmək düyməsi */}
      <button
        type="button"
        onClick={handleOpenModal}
        aria-label="Favoritlərdən sil"
      >
        <MdDeleteOutline className="size-5 cursor-pointer" />
      </button>

      {/* Silmə təsdiq modalı */}
      {isOpenModal && (
        <ModalComponent handleCloseModal={handleCloseModal}>
          <div>
            <h2 className="text-center text-xl font-semibold">
              Məhsulu seçilmişlərdən silmək istəyirsiniz?
            </h2>

            <div className="mt-8 flex gap-3">
              <button onClick={handleCloseModal}>
                Ləğv et
              </button>

              <button onClick={handleConfirmDelete}>
                Sil
              </button>
            </div>
          </div>
        </ModalComponent>
      )}
    </>
  );
};

export default DeleteFavoriteComponent;