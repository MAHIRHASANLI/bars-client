"use client";

import ModalComponent from "@/components/shared/modal/modal_component";

const LoginModalComponent = ({
  handleCloseModal,
}: {
  handleCloseModal: () => void;
}) => {
  return (
    <ModalComponent handleCloseModal={handleCloseModal}>
      <div>
        <h2 className="pb-4 text-center text-xl leading-6 font-semibold">
          Daxil ol və ya qeydiyyatdan keç
        </h2>

        <div>
          <input
            id="email"
            name="email"
            type="text"
            placeholder="E-poçt ünvanınızı və ya telefon nömrənizi daxil edin*"
            className="mt-4 box-border w-full min-w-0 rounded-sm border border-(--line-color) p-3 text-sm outline-none focus:ring-1 focus:ring-(--logo-color) max-[1000px]:p-2 max-[1000px]:text-xs"
          />

          <p className="mt-2 text-start text-xs font-normal text-gray-600">
            Bütün tələb olunan sahələri doldurun
          </p>
        </div>

        <button
          type="button"
          className="mt-10 w-full cursor-pointer rounded-4xl border border-(--logo-color) bg-(--logo-color) px-8 py-4 text-sm leading-4 font-semibold text-white duration-300 hover:border-(--logo-color-hover) hover:bg-(--logo-color-hover) max-[800px]:px-5 max-[800px]:py-3 max-[800px]:text-xs"
        >
          Davam et
        </button>
      </div>
    </ModalComponent>
  );
};

export default LoginModalComponent;
