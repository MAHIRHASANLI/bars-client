 

// ProductAdminListDto: admin cədvəli
export type ProductAdminListItemDto = {
  id: number;
  title: string;
  price: number;
  brand?: string;
  stockQuantity: number;
  isPublished: boolean;
  order: number;
  categoryName: string;
  createdAt: string;
  discountPrice: number | null;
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
// ProductCardDto
export type ProductCard = {
  id: number;
  title: string;
  subtitle: string;
  slug: string;
  price: number;
  discountPrice: number | null;
  badge: string | null;
  mainImage: ProductImageDto | null;
};

// ProductSectionWithProductsDto
export type ProductSection = {
  id: number;
  title: string;
  slug: string;
  products: ProductCard[];
};

// ProductDetailDto
export type ProductDetail = Omit<ProductCard, "mainImage"> & {
  description: string | null;
  inStock: boolean;
  brand: string | null;
  brandCountry: string | null;
  images: ProductImageDto[];
  metaTitle: string | null;
  metaDescription: string | null;
};