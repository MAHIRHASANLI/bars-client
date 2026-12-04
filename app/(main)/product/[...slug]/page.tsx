import type { Metadata } from "next";

import CategoriesContainer from "@/containers/(main)/categories_layout";
import ProductDetailSection from "@/sections/(main)/category_detail";
import { ProductType } from "@/types/links";

// URL-dən gələn parametrlərin tipi.
type Props = {
  params: Promise<{
    slug: string[];
  }>;
};

// Səhifənin SEO məlumatları.
// export async function generateMetadata({
//   params,
// }: Props): Promise<Metadata> {
//   const { slug } = await params;

//   const category = slug[0];
//   const productSlug = slug[1];

//   if (!category || !productSlug) {
//     return {
//       title: "Məhsul tapılmadı | BARS",
//     };
//   }

//   const product = await getProductBySlug(category, productSlug);

//   if (!product) {
//     return {
//       title: "Məhsul tapılmadı | BARS",
//     };
//   }

//   return {
//     title: product.metaTitle || product.title,
//     description: product.metaDescription || product.description || "",
//   };
// }

// Səhifənin görünən hissəsi.
export default function ProductPage({ params }: Props) {
  return (
    <CategoriesContainer>
      <ProductDetailSection params={params} />
    </CategoriesContainer>
  );
}




// Slug vasitəsilə məhsulu backend-dən gətirir.
export async function getProductBySlug(
  category: string,
  productSlug: string,
): Promise<ProductType | null> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/products/${category}/${productSlug}`,
      {
        method: "GET",
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return null;
    }

    const product: ProductType = await response.json();

    return product;
  } catch (error) {
    console.error("Məhsul gətirilərkən xəta baş verdi:", error);
    return null;
  }
}