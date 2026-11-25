import ContentCategorySection from "@/sections/(blog)/category";
import PartnershipsSection from "@/sections/shared/partnerships_section";

const CategoryContainer = ({ slug }: { slug: string }) => (
  <>
    <ContentCategorySection slug={slug} />{" "}
    {/* Bölmələri vizual olaraq ayıran tam enli xətt */}
    <div className="full-bleed-line" />
    <PartnershipsSection />
  </>
);

export default CategoryContainer;
