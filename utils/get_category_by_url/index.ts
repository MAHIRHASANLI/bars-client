// import { categoryDatas } from "@/api/linklerin_muveqqeti_yerlesmesi";
// import { CategoryType } from "@/types/links";

// // Tam URL-ə uyğun kateqoriyanı tapır.
// export const getCategoryByUrl = (
//   pathname: string
// ): CategoryType | undefined => {
//   const normalizedPath = pathname.replace(/^\/|\/$/g, "");

//   for (const category of categoryDatas) {
//     const categoryUrl = category.slug;

//     if (normalizedPath === categoryUrl) {
//       return category;
//     }

//     const child = category.children.find(
//       (item) => `${categoryUrl}/${item.slug}` === normalizedPath
//     );

//     if (child) return child;
//   }

//   return undefined;
// };