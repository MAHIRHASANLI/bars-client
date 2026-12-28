import { ProductCard } from "./product";

export type ProductSectionDtoType = {
  id: number;
  title: string;
  slug: string;
  order: number;
};

export type ProductSectionSaveType = {
  title: string;
  slug: string;
};

export type ProductSectionWithProductsType = ProductSectionDtoType & {
  products: ProductCard[];
};