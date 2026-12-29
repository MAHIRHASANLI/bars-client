import { z } from "zod";

const emptyToZero = (v: unknown) => (v === "" ? 0 : v);

const requiredText = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(1, `${label} boş ola bilməz`)
    .min(min, `${label} ən azı ${min} simvol olmalıdır`)
    .max(max, `${label} ən çox ${max} simvol ola bilər`);

const optionalText = (label: string, max: number) =>
  z
    .string()
    .trim()
    .max(max, `${label} ən çox ${max} simvol ola bilər`)
    .nullish();
const imageSchema = z.object({
  id: z.number().optional(),
  imageUrl: z.string().min(1),
  altText: z.string(),
  file: z
    .instanceof(File)
    .refine((f) => f.size <= 5 * 1024 * 1024, "Şəklin ölçüsü 5 MB-dan çox olmamalıdır")
    .optional(),
});
export const productSchema = z
  .object({
    title: requiredText("Məhsulun adı", 3, 150),
    subtitle: requiredText("Alt başlıq", 3, 200),
    description: optionalText("Məhsul haqqında mətn", 10000),

    slug: requiredText("Slug", 3, 160).regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug yalnız kiçik latın hərfləri, rəqəm və tire ilə yazılmalıdır",
    ),

    price: z.preprocess(
      emptyToZero,
      z
        .number()
        .min(0.01, "Qiymət 0-dan böyük olmalıdır")
        .max(1_000_000, "Qiymət çox böyükdür"),
    ),

    discountPrice: z.preprocess(
      (v) => (v === "" || v === undefined || v === 0 ? null : v),
      z.number().positive("Endirimli qiymət 0-dan böyük olmalıdır").nullable(),
    ),

    stockQuantity: z.preprocess(
      emptyToZero,
      z
        .number()
        .int("Anbar qalığı tam ədəd olmalıdır")
        .min(0, "Anbar qalığı mənfi ola bilməz")
        .max(1_000_000, "Anbar qalığı çox böyükdür"),
    ),

    badge: optionalText("Etiket", 30),
    isPublished: z.boolean(),

    order: z.preprocess(
      emptyToZero,
      z
        .number()
        .int("Sıra tam ədəd olmalıdır")
        .min(0, "Sıra mənfi ola bilməz"),
    ),

    brandId: z.number().int().positive("Brend düzgün seçilməyib").nullish(),
    categoryId: z.number().int().positive("Kateqoriya seçilməlidir"),

    images: z
      .array(imageSchema)
      .min(1, "Ən azı 1 şəkil əlavə edin")
      .max(10, "Ən çox 10 şəkil əlavə etmək olar")
      .superRefine((images, ctx) => {
        images.forEach((img, i) => {
          const alt = img.altText.trim();

          if (!alt || alt.length > 125) {
            ctx.addIssue({
              code: "custom",
              path: [i, "altText"],
              message: `Şəkil ${i + 1}: Alt text 1-125 simvol olmalıdır`,
            });
          }
        });
      }),

productSectionRelations: z
  .array(z.object({ productSectionId: z.number().int().positive() }))
  .min(1, "Ən azı 1 section seçin"),

    createdAt: z.string().nullish(),
    metaTitle: optionalText("Meta başlıq", 60),
    metaDescription: optionalText("Meta təsvir", 160),
  })
  .refine((d) => d.discountPrice === null || d.discountPrice < d.price, {
    message: "Endirimli qiymət əsas qiymətdən kiçik olmalıdır",
    path: ["discountPrice"],
  });