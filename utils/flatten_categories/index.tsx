import {
  allNavigationDatas,
  categoryDatas,
} from "@/api/linklerin_muveqqeti_yerlesmesi";
import { NavigationType } from "@/types/links";

// Naviqasiya elementlərini bir səviyyəli massivə çevirir.
export const flattenNavigation = (items: NavigationType[]) =>
  items.flatMap((item) =>
    "children" in item ? [item, ...item.children] : [item]
  );

//! Bütün naviqasiya elementləri.
export const flattenAllNavigationDatas = flattenNavigation(allNavigationDatas);

//! Kateqoriyalar və birbaşa alt kateqoriyaları.
export const flattenCategoryDatas = categoryDatas.flatMap((category) => [
  category,
  ...category.children,
]);