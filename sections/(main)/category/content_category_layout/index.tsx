import PageHeading from "@/components/shared/headings/page_heading_component_h1";
import { notFound } from "next/navigation";
import CategoryCampaignComponent from "../category_campaign";
import { getCategoryByUrl } from "@/utils/get_category_by_url";

const ContentCategorySection = ({ pathname }: { pathname: string }) => {
console.log("pathname : ",pathname)

  const category = getCategoryByUrl(pathname);
  if (!category) notFound();
  
  return (
    <section className="py-8 max-[1000px]:pt-6">
      {/* SEHIFE BASLIQI H1 TEQI */}
      <PageHeading title={category.name} className="pb-6 max-[1000px]:pb-3" />
      {/* CATEGORIYA SEHIFENIN CONTENTI, SIDEBAR VE MEHSULLAR OLAN HISSE */}
      <CategoryCampaignComponent category={category} />
    </section>
  );
};

export default ContentCategorySection;
