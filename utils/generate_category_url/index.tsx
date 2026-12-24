import { CategoryType } from "@/types/category";

// Kateqoriyanın tam URL-ini yaradır.
export const generateCategoryUrl = (
  category: CategoryType,
  child?: CategoryType
): string => {
  const parentPath = `/category/${category.slug}`;

  if (!child || child.slug === category.slug) {
    return parentPath;
  }

  return `${parentPath}/${child.slug}`;
};