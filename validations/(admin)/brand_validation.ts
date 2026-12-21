
import { z } from "zod";

export const brandSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Brend adı boş ola bilməz")
    .max(100, "Brend adı maksimum 100 simvol ola bilər"),

  logoUrl: z
    .string()
    .trim()
    .url("Düzgün logo URL-i daxil edin")
    .or(z.literal(""))
    .nullable(),

  websiteUrl: z
    .string()
    .trim()
    .url("Düzgün veb-sayt ünvanı daxil edin")
    .or(z.literal(""))
    .nullable(),

  isActive: z.boolean(),

  order: z
    .number()
    .int("Sıralama tam ədəd olmalıdır")
    .min(0, "Sıralama mənfi ola bilməz"),
});
