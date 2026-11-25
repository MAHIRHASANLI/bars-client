import BlogDetailSection from "@/sections/(blog)/blog_detail";

const BlogDetailContainer = ({ id }: { id: string }) => {
  return (
    <>
      <BlogDetailSection id={id} />{" "}
      {/* Bölmələri vizual olaraq ayıran tam enli xətt */}
      <div className="full-bleed-line" />
    </>
  );
};

export default BlogDetailContainer;
