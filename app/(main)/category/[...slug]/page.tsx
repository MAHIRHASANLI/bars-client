import CategoriesContainer from "@/containers/(main)/categories_layout";
import ContentCategorySection from "@/sections/(main)/category/content_category_layout";
import ProductDetailSection from "@/sections/(main)/category_detail";
import { flattenCategoryDatas } from "@/utils/flatten_categories";
// import CategoryContainer from "@/containers/(user)/category";
import {   getCategoryByUrl } from "@/utils/get_category_by_url";

// URL-dən gələn kateqoriya parametrlərinin tipini müəyyən edir.
type Props = {
  params: Promise<{
    slug: string[];
  }>;
};

export default async function CategoryPage({ params }: Props) {
  // URL-dən gələn slug parametrlərini əldə edirik.
  const { slug } = await params;
// console.log("slug: ", slug);
  // Slug massivini tam kateqoriya URL-inə çeviririk.
  // Məsələn: ["adhesives", "silicones"] → "/category/adhesives/silicones"
  const pathname = `/category/${slug.join("/")}`;
  // Verilmiş URL-ə uyğun kateqoriyanın mövcudluğunu yoxlayırıq.
  const category = getCategoryByUrl(pathname);
  // const aa = flattenCategoryDatas(category)
  // console.log(category)
  // !men params in links arrayinda olub olmamagini yoxlayib, ture gelirse category sehifesine false gelirse slug arrayindan sonuncu ElementInternals(yeniki bu id dir) goturub detail sehifesini gostererek one kecid etmeliyem
  const productId = slug[slug.length - 1].toString();
  // console.log("category: ",category)
  // Kateqoriya tapılmadıqda 404 səhifəsini göstəririk.
  const content = category ? (
    <ContentCategorySection pathname={pathname} />
  ) : (
    <ProductDetailSection productId={productId} categoryPathname={category} />
  );
  return <CategoriesContainer>{content}</CategoriesContainer>;
}
