import { ProductCard } from "@/types/product";

export const getPrice = (p: Pick<ProductCard, "price" | "discountPrice">) => {
  const hasDiscount =
    p.discountPrice != null && p.discountPrice > 0 && p.discountPrice < p.price;

  return { hasDiscount, currentPrice: hasDiscount ? p.discountPrice! : p.price };
};