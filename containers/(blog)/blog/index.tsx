import { blogSections } from "@/api/linklerin_muveqqeti_yerlesmesi";
import BlogContentSection from "@/sections/(blog)/blog";
import QuickOrderSection from "@/sections/(main)/home/quick_order_section";

const BlogPageContainer = () => {
  return (
    <>
      {blogSections.map((section) => (
        <BlogContentSection
          key={section.id}
          title={section.sectionTitle}
          news={section.news}
          slug={section.id}
        />
      ))}
      {/* Bölmələri vizual olaraq ayıran tam enli xətt */}
      <div className="full-bleed-line" />
      <QuickOrderSection/>
    </>
  );
};

export default BlogPageContainer;
