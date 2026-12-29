import { CategoryWithProductType } from "@/types/category";

// Kateqoriyanın tam URL-ini yaradır.
export const generateCategoryUrl = (
  category: CategoryWithProductType,
  child?: CategoryWithProductType
): string => {
  const parentPath = `/category/${category.slug}`;

  if (!child || child.slug === category.slug) {
    return parentPath;
  }

  return `${parentPath}/${child.slug}`;
};