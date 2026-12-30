import { getDataSearchProducts } from "@/api/products_request";
import CategoryProductsComponent from "@/components/(main)/catecory/category_products";
import PageHeading from "@/components/shared/headings/page_heading_component_h1";
import { ProductCard } from "@/types/product";

const SearchSection = async ({ query }: { query: string }) => {
  const search = query.trim().toLocaleLowerCase();
  const searchProducts = await getDataSearchProducts<ProductCard>(search);
  return (
    <section className="py-8 max-[999px]:py-4">
      <PageHeading
        title="Axtarış nəticələri"
        align="center"
        className="max-[999px]:mb-3"
      />
      <CategoryProductsComponent query={query} products={searchProducts} />
    </section>
  );
};

export default SearchSection;
