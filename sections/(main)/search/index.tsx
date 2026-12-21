
import CategoryProductsComponent from "@/components/(main)/catecory/category_products";
import PageHeading from "@/components/shared/headings/page_heading_component_h1";

const SearchSection = ({ query }: { query: string }) => {
  return (
    <section className="py-8 max-[999px]:py-4">
      <PageHeading title="Axtarış nəticələri" align="center" className="max-[999px]:mb-3"/>
      <CategoryProductsComponent query={query} />
    </section>
  );
};

export default SearchSection;
