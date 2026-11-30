
"use client";

import { useModalBehavior } from "@/hooks/use_modal_behavior";
import { createPortal } from "react-dom";
import { IoMdClose } from "react-icons/io";
import { ReactNode } from "react";

type ModalComponentProps = {
  handleCloseModal: () => void;
  children: ReactNode;
};

const ModalComponent = ({
  handleCloseModal,
  children,
}: ModalComponentProps) => {
  // Modal açıq olduqda arxa səhifənin scroll edilməsinin qarşısını alır
  // Escape düyməsi ilə modalı bağlayır və əvvəlki scroll vəziyyətini bərpa edir
  useModalBehavior(handleCloseModal);

  return createPortal(
    <div
      className="fixed inset-0 z-9999 flex justify-center bg-black/50"
      onClick={handleCloseModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute top-40 left-1/2 w-[40%] -translate-x-1/2 rounded-4xl border border-solid border-(--logo-color) bg-white p-[60px_56px_66px] shadow-[0_0_100px_rgba(0,0,0,0.25)] max-[1000px]:w-[92%] max-[1000px]:rounded-3xl max-[1000px]:p-[30px_46px_46px]"
      >
        {/* Modal daxilində ötürülən məzmun */}
        {children}

        {/* Modalı bağlama düyməsi */}
        <button
          type="button"
          onClick={handleCloseModal}
          aria-label="Modalı bağla"
        >
          <IoMdClose className="absolute top-5 right-5 cursor-pointer rounded-full bg-black/6 p-2 text-4xl font-normal transition-all duration-300 hover:bg-(--logo-color) hover:text-white" />
        </button>
      </div>
    </div>,
    document.body,
  );
};

export default ModalComponent;
