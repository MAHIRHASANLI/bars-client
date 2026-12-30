import { CategoryDtoType } from "@/types/category";

// Kateqoriyanın tam URL-ini yaradır.
export const generateCategoryUrl = (
  category: CategoryDtoType,
  child?: CategoryDtoType
): string => {
  const parentPath = `/category/${category.slug}`;

  if (!child || child.slug === category.slug) {
    return parentPath;
  }

  return `${parentPath}/${child.slug}`;
};