import { z } from "zod";

export const productSchema = z.object({
  title: z.string().min(1, "Məhsulun adı boş ola bilməz"),

  subtitle: z.string().min(1, "Alt başlıq boş ola bilməz"),

  description: z.string().optional(),

  slug: z.string().min(1, "Slug daxil edilməlidir"),

  price: z.number().min(0.01, "Qiymət 0-dan böyük olmalıdır"),

  discountPrice: z.number().nullable(),

  stockQuantity: z.number().min(0, "Anbar qalığı mənfi ola bilməz"),

  badge: z.string().optional(),

  isPublished: z.boolean(),

  order: z.number(),

  brandId: z.number().nullable(),

  categoryId: z.number().min(1, "Kateqoriya seçilməlidir"),

  productImages: z.array(z.any()),

  createdAt: z.string(),

  metaTitle: z.string().optional(),

  metaDescription: z.string().optional(),
});