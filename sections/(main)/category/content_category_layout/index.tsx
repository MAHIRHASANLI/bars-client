import PageHeading from "@/components/shared/headings/page_heading_component_h1";
import { notFound } from "next/navigation";
import CategoryCampaignComponent from "../category_campaign";
import { getDataBySlugCategory } from "@/api/categories_request";
import { CategoryWithProductType } from "@/types/category";

const ContentCategorySection = async ({ pathname }: { pathname: string }) => {
  const slug = pathname.split("/").filter(Boolean).at(-1) ?? "";

  const category =
    await getDataBySlugCategory<CategoryWithProductType>(slug);

  if (!category) notFound();

  return (
    <section className="py-8 max-[1000px]:pt-6">
      <PageHeading title={category.name} className="pb-6 max-[1000px]:pb-3" />
      <CategoryCampaignComponent category={category} />
    </section>
  );
};

export default ContentCategorySection;