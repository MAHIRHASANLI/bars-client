"use client";

import SecondaryButton from "@/components/shared/buttons/secondary_btn";
import type { PriceRange } from "@/sections/(main)/category/category_campaign";
import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";

type Props = {
  setIsFilterOpen: Dispatch<SetStateAction<boolean>>;
  setPriceRange: Dispatch<SetStateAction<PriceRange>>;
};

const FormPriceRangeFilterComponent = ({
  setIsFilterOpen,
  setPriceRange,
}: Props) => {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Filter panelini bağlayır.
  function handleCloseFilter() {
    setIsFilterOpen(false);
  }

  // Daxil edilmiş qiymət aralığını tətbiq edir.
  function handleSubmitFilter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);

    // Minimum qiymət maksimum qiymətdən böyük ola bilməz.
    if (min !== null && max !== null && min > max) {
      return;
    }

    // Qiymət aralığını valideyn komponentə ötürür.
    setPriceRange({
      min,
      max,
    });

    handleCloseFilter();
  }

  return (
    <form
      className="border-t border-(--line-color) py-5 max-[1000px]:py-4"
      onSubmit={handleSubmitFilter}
    >
      <h3 className="text-xl text-black max-[1000px]:text-lg">
        Qiymət, ₼
      </h3>

      <p className="mt-3 text-sm text-(--secondary-color)">
        Ən yüksək qiymət 14 599 ₼
      </p>

      <div className="my-5 grid grid-cols-2 gap-3">
        <input
          type="number"
          placeholder="-dən"
          min="0"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="h-17 w-full rounded-sm border border-(--line-color) px-4 text-lg outline-none placeholder:text-(--secondary-color) focus:border-(--logo-color) max-[1000px]:h-14 max-[1000px]:text-base"
        />

        <input
          type="number"
          placeholder="qədər"
          min="0"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="h-17 w-full rounded-sm border border-(--line-color) px-4 text-lg outline-none placeholder:text-(--secondary-color) focus:border-(--logo-color) max-[1000px]:h-14 max-[1000px]:text-base"
        />
      </div>

      <SecondaryButton type="submit">
        Tətbiq et
      </SecondaryButton>
    </form>
  );
};

export default FormPriceRangeFilterComponent;