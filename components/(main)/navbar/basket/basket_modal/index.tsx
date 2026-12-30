"use client";

import { createPortal } from "react-dom";
import { formatPrice } from "@/utils/format_price_component";
import { useBasketStore } from "@/stores/basket_store";
import { useModalBehavior } from "@/hooks/use_modal_behavior";
import LikeButtonComponent from "@/components/shared/buttons/btn_like";
import { MdDeleteOutline } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import PrimaryButton from "@/components/shared/buttons/primary_button";
import SecondaryButton from "@/components/shared/buttons/secondary_btn";
import QuantitySelectorComponent from "@/components/shared/quantity_selector";
import ProductThumbnailComponent from "../product_thumbnail_component";
import { getPrice } from "@/utils/get_price";

const BasketModalComponent = ({
  handleCloseModal,
  totalQuantity = 0,
}: {
  handleCloseModal: () => void;
  totalQuantity: number;
}) => {
  // Modal açıq olduqda: Arxa səhifənin scroll edilməsinin qarşısını alır
  // Escape düyməsinə basıldıqda modalı bağlayır. Modal bağlananda əvvəlki scroll vəziyyətini bərpa edir.
  useModalBehavior(handleCloseModal);
  //! BASKETDEKI MEHSULLARI GETIRIRIK Zustand-dan səbət məlumatlarını almaq
  const basketDatas = useBasketStore((state) => state.basketDatas);

  // Səbətdə olan məhsullar təkliflərdə təkrar görünməsin

  //!Zustand BASKETDEN KART SILMEK
  const removeBasketItem = useBasketStore((store) => store.removeBasketItem);
  function handleRemoveBasketItem(itemId: number) {
    removeBasketItem(itemId);
  }
  //! ZUSTAND ILE UMUMI QIYMETI YAZMAQ

  const totalPrice = basketDatas.reduce(
    (sum, item) => sum + getPrice(item).currentPrice * item.quantity,
    0,
  );
  // const clearBasketData = useBasketStore((state) => state.clearBasket);
  // const handleClearBtn = () => {
  //   clearBasketData();
  // };
  return createPortal(
    <div
      className="fixed inset-0 z-9999 flex justify-end bg-black/50 opacity-100 transition-opacity duration-400 starting:opacity-0"
      onClick={() => handleCloseModal()}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Səbət"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-[min(610px,100%)] translate-x-0 flex-col bg-white shadow-[-10px_0_40px_rgba(0,0,0,0.2)] transition-transform duration-300 ease-out starting:translate-x-full motion-reduce:transition-none"
      >
        {/* Başlıq */}
        <div className="flex items-center justify-between border-b border-(--line-color) px-6 py-6 max-[500px]:px-4 max-[500px]:py-4">
          <h2 className="text-2xl font-semibold text-[#1d1d1f] max-[500px]:text-xl">
            Səbət ({totalQuantity})
          </h2>
          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Bağla"
            className="cursor-pointer rounded-full p-2 text-[#1d1d1f] duration-300 hover:bg-[#f5f5f7]"
          >
            <IoMdClose className="size-8" />
          </button>
        </div>

        {/* Scroll olunan hissə */}
        <div className="thin-scroll flex-1 overflow-y-auto px-6 max-[500px]:px-4">
          {basketDatas.length === 0 ? (
            <p className="py-20 pb-8 text-center text-sm text-(--secondary-color)">
              Səbətiniz boşdur
            </p>
          ) : (
            <ul>
              {basketDatas.map((item) => {
                const { hasDiscount, currentPrice } = getPrice(item);

                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-4 border-b border-(--line-color) py-4"
                  >
                    <ProductThumbnailComponent
                      imageUrl={item.mainImage?.imageUrl}
                      alt={item.title}
                      badge={item.quantity}
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-base font-medium text-[#1d1d1f] max-[500px]:text-sm">
                        {item.title}
                      </p>
                      <p className="truncate text-sm text-(--secondary-color) max-[500px]:text-xs">
                        {item.subtitle}
                      </p>

                      <div className="mt-1 flex flex-wrap items-baseline gap-2">
                        <span
                          className={`text-sm font-semibold ${
                            hasDiscount
                              ? "text-(--color-tone-orange)"
                              : "text-[#1d1d1f]"
                          }`}
                        >
                          {formatPrice(currentPrice)} ₼
                        </span>
                        {hasDiscount && (
                          <span className="text-xs text-(--color-tone-neutral) line-through">
                            {formatPrice(item.price)} ₼
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="inline-flex flex-col items-center">
                      <QuantitySelectorComponent item={item} />

                      <div className="mt-2 flex items-center justify-center gap-10 max-[500px]:mt-1 max-[500px]:gap-5">
                        <LikeButtonComponent item={item} />

                        <button
                          type="button"
                          aria-label="Sil"
                          className="cursor-pointer text-(--secondary-color) transition-colors duration-200 hover:text-(--color-tone-red)"
                          onClick={() => handleRemoveBasketItem(item.id)}
                        >
                          <MdDeleteOutline className="size-5 max-[1000px]:size-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Sabit alt hissə: scroll olanda da görünür */}
        <div className="flex flex-col gap-3 border-t border-(--line-color) bg-white px-6 py-4 shadow-[0_-6px_16px_rgba(0,0,0,0.05)] max-[500px]:px-4">
          {/* ▼▼▼ YENİ BLOK 2: ÜMUMİ SİFARİŞ ▼▼▼ */}
          <div className="rounded-xl bg-neutral-100 py-5 max-[500px]:py-3">
            <div className="mx-auto flex max-w-[1640px] flex-wrap items-end justify-between gap-5 px-5 max-[500px]:flex-col max-[500px]:items-start max-[500px]:gap-3 max-[500px]:px-3">
              {/* Sol tərəf */}
              <div>
                {/* Təhlükəsiz sifariş */}
                <div className="flex items-center gap-2 text-lg font-medium text-neutral-500 max-[500px]:text-sm">
                  <svg
                    viewBox="0 0 24 28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                    className="h-7 w-6 text-neutral-400 max-[500px]:h-5 max-[500px]:w-4"
                  >
                    <rect x="3" y="11" width="18" height="15" rx="2" />
                    <path d="M7 11V8a5 5 0 0 1 10 0v3M12 16v4" />
                  </svg>
                  <span>Təhlükəsiz sifariş</span>
                </div>

                {/* Ödəniş loqoları */}
                <div className="mt-2 flex gap-2 max-[500px]:mt-1">
                  <div className="flex h-7 w-10 items-center justify-center rounded bg-white text-[13px] font-bold text-neutral-800">
                    Pay
                  </div>
                  <div className="flex h-7 w-10 items-center justify-center rounded bg-white text-[13px] font-bold text-neutral-800">
                    G Pay
                  </div>
                  <div className="flex h-7 w-10 items-center justify-center rounded bg-white">
                    <span className="relative block h-4 w-6">
                      <span className="absolute left-0 top-0 h-4 w-4 rounded-full bg-[#eb001b]" />
                      <span className="absolute right-0 top-0 h-4 w-4 rounded-full bg-[#f79e1b] opacity-90" />
                    </span>
                  </div>
                  <div className="flex h-7 w-10 items-center justify-center rounded bg-white text-[13px] font-bold italic tracking-wide text-[#1a1f71]">
                    VISA
                  </div>
                </div>
              </div>

              {/* Sağ tərəf */}
              <div className="flex flex-col items-end gap-4 max-[500px]:w-full max-[500px]:items-start">
                <div className="mt-2.5 flex items-baseline gap-4 max-[500px]:mt-0 max-[500px]:w-full max-[500px]:justify-between max-[500px]:gap-2">
                  <span className="text-[20px] text-neutral-700 max-[500px]:text-base">
                    Cəmi:
                  </span>
                  {/* FUNKSİONALLIQ: ümumi məbləği (bütün məhsulların cəmi) bura dinamik yazın */}
                  <span className="text-[26px] font-bold text-black max-[500px]:text-xl">
                    {formatPrice(totalPrice)} ₼
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* ▲▲▲ YENİ BLOK 2 SONU ▲▲▲ */}
          <PrimaryButton href="/checkout" onClick={handleCloseModal}>
            Sifarişi rəsmiləşdirmək
          </PrimaryButton>
          <SecondaryButton type="button" onClick={handleCloseModal}>
            Alış-verişə davam edin
          </SecondaryButton>
        </div>
      </aside>
    </div>,
    document.body,
  );
};

export default BasketModalComponent;
