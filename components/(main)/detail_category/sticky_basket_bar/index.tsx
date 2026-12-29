"use client";

import { CiDeliveryTruck } from "react-icons/ci";
import { IoStorefrontOutline } from "react-icons/io5";
import { useBasketStore } from "@/stores/basket_store";
import { showToast } from "@/components/shared/toast";
import PrimaryButton from "@/components/shared/buttons/primary_button";
import SecondaryButton from "@/components/shared/buttons/secondary_btn";
import { ProductDetailDtoType } from "@/types/product";
import { getPrice } from "@/utils/get_price";

const StickyBasketBarComponent = ({ product }: { product: ProductDetailDtoType }) => {
  const addBasketItem = useBasketStore((store) => store.addBasketItem);
  const { hasDiscount, currentPrice } = getPrice(product);

  function handleAddBasket() {
    addBasketItem(product);
    showToast(`${product.title} səbətə əlavə edildi`);
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-4000 border-t border-(--line-color) bg-(--main-color) py-1">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <div className="flex flex-col gap-1 text-sm">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold">
              <IoStorefrontOutline className="size-5 text-(--secondary-color)" />
              Özün götürmə
            </p>
            <p className="mt-px pl-7 text-(--color-tone-green)">
              Mağazadan təhvil almaq mümkün olacaq.
            </p>
          </div>
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
            <CiDeliveryTruck className="size-5 text-(--secondary-color)" />
            Çatdırılma
          </p>
        </div>

        <div className="flex items-baseline gap-3">
          <p className={`text-2xl font-bold ${hasDiscount ? "text-(--color-tone-orange)" : ""}`}>
            {currentPrice} ₼
          </p>
          {hasDiscount && (
            <p className="text-base text-(--color-tone-neutral) line-through">
              {product.price} ₼
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <PrimaryButton onClick={handleAddBasket} type="button">
            Səbətə
          </PrimaryButton>
          <SecondaryButton type="button">İndi al</SecondaryButton>
        </div>
      </div>
    </div>
  );
};

export default StickyBasketBarComponent;