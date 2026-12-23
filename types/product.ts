import { ImageItem } from "@/components/(admin)/common/form/image_alt_section";

// ProductCardDto: kartlar
export type ProductCard = {
  id: number;
  title: string;
  subtitle: string;
  slug: string;
  price: number;
  discountPrice: number | null;
  badge: string | null;
  mainImageUrl: string | null;
};

// SectionWithProductsDto: ana səhifə
export type ProductSection = {
  id: number;
  name: string;
  products: ProductCard[];
};

// ProductDetailDto: məhsul səhifəsi
export type ProductDetail = Omit<ProductCard, "mainImageUrl"> & {
  description: string | null;
  inStock: boolean;
  brandName: string | null;
  categoryName: string;
  imageUrls: string[];
  metaTitle: string | null;
  metaDescription: string | null;
};

// ProductAdminListDto: admin cədvəli
export type ProductAdminListItem = {
  id: number;
  title: string;
  price: number;
  stockQuantity: number;
  isPublished: boolean;
  order: number;
  categoryName: string;
  createdAt: string;
};

// ProductAdminFormDto: əlavə et və redaktə
export interface ProductAdminFormValues {
    id: number;
    title: string;
    subtitle: string;
    description: string | null;
    slug: string;
    price: number;
    discountPrice: number | null;
    stockQuantity: number;
    metaTitle: string | null;
    metaDescription: string | null;
    isPublished: boolean;
    brandId: number | null;
    categoryId: number;
    badge: string | null;
    order: number;
    productSectionRelations: ProductSectionRelationDto[];
    images: ProductImageDto[];
    createdAt: string
}

export interface ProductSectionRelationDto {
    productSectionId: number;
}

export interface ProductImageDto {
    id: number | string;
    imageUrl: string;
    altText: string;
    file?: File;
}