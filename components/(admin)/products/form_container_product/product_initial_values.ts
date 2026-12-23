import { ProductAdminFormValues } from "@/types/product";

export const createProductInitialValues = (): ProductAdminFormValues => ({
    id: 0,
    title: "",
    subtitle: "",
    description: "",
    slug: "",

    price: 0,
    discountPrice: null,
    stockQuantity: 0,

    metaTitle: "",
    metaDescription: "",

    isPublished: false,
    order: 0,

    brandId: null,
    categoryId: 0,
    badge: "",

    productSectionRelations: [],
    images: [],

    createdAt: "",
});