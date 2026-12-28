"use client";

import { useState } from "react";
import { BiSolidBasket } from "react-icons/bi";
import { CiShoppingBasket } from "react-icons/ci";
import { useBasketStore } from "@/stores/basket_store";
import { ProductCard } from "@/types/product";
import { showToast } from "../../toast";

const BtnBasketIconComponent = ({ product }: { product: ProductCard }) => {
  const [isLoading, setIsLoading] = useState(false);

  //! MƏHSULUN SƏBƏTDƏ OLUB-OLMADIĞINI YOXLAMAQ
  const isInBasket = useBasketStore((store) =>
    store.basketDatas.some((item) => item.id === product.id),
  );

  //! ZUSTAND: SƏBƏTƏ MƏHSUL ƏLAVƏ ETMƏK
  const addBasketItem = useBasketStore((store) => store.addBasketItem);

  const handleAddBasket = async () => {
    if (isLoading || isInBasket) return;

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      addBasketItem(product);
      showToast(`${product.title} səbətə əlavə edildi`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      disabled={isLoading || isInBasket}
      onClick={handleAddBasket}
      aria-label={isInBasket ? "Səbətdədir" : "Səbətə əlavə et"}
    >
      {isInBasket ? (
        <BiSolidBasket className="size-6 cursor-pointer text-(--logo-color) transition-colors duration-200 max-[1000px]:size-4" />
      ) : (
        <CiShoppingBasket className="size-6 cursor-pointer text-(--secondary-color) transition-colors duration-200 hover:text-(--logo-color) max-[1000px]:size-4" />
      )}
    </button>
  );
};

export default BtnBasketIconComponent;