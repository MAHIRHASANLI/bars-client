import { ProductImageType } from "@/types/links";

export type ProductFormValues = {
  id: number;

  title: string;
  subtitle: string;
  slug: string;
  description: string;

  price: number;
  discountPrice: number | null;
  stockQuantity: number;

  badge: string;

  isPublished: boolean;
  order: number;

  brandId: number | null;
  categoryId: number | null;

  productImages: ProductImageType[];

  createdAt: string;

  metaTitle: string;
  metaDescription: string;
};
export const createProductInitialValues = (): ProductFormValues => ({
  id: 0,
  title: "",
  subtitle: "",
  description: "",
  slug: "",

  price: 0,
  discountPrice: null,
  stockQuantity: 0,

  badge: "",

  isPublished: false,
  order: 0,

  brandId: null,
  categoryId: null,

  productImages: [],

  createdAt: "",

  metaTitle: "",
  metaDescription: "",
});