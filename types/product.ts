 

// ProductAdminListDto: admin cədvəli
export interface ProductAdminListItemDtoType {
    id: number;
    title: string;
    price: number;
    discountPrice: number | null;
    stockQuantity: number;
    isPublished: boolean;
    order: number;
    categoryName: string;
    createdAt: string;
    imageUrl: string | null;
}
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
    id: number ;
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
export type ProductDetailDtoType = {
  id: number;
  title: string;
  subtitle: string;
  description: string | null;
  slug: string;
  price: number;
  discountPrice: number | null;
  badge: string | null;
  inStock: boolean;
  brand: string | null;
  brandCountry: string | null;
  images:  ProductImageDto[];
  metaTitle: string | null;
  metaDescription: string | null;
};