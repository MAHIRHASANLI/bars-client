
import MainImageComponent from "@/components/(blog)/blog_detail/main_img";
import OtherBlogsComponent from "@/components/(blog)/blog_detail/other_blogs";
import BlogContentComponent from "@/components/(blog)/blog_detail/blog_content";
import { getNewsById } from "@/api/linklerin_muveqqeti_yerlesmesi";
import { notFound } from "next/navigation";

// Blogun ID-si əsasında ətraflı məlumatını göstərən bölmə
const BlogDetailSection = ({ id }: { id: string }) => {
  // Verilmiş ID-yə uyğun xəbəri və ya məqaləni əldə edirik
  const blog = getNewsById(id);

  // Blog tapılmadıqda Next.js-in 404 səhifəsinə yönləndiririk
  if (!blog) return notFound();

  return (
    <article>
      {/* Blogun əsas şəklini göstəririk */}
      <MainImageComponent blog={blog} />

      {/* Blog məzmununu və digər blogları iki sütunlu strukturda yerləşdiririk */}
      <div className="mx-auto grid w-full grid-cols-1 gap-8 py-8 sm:py-12 min-[1001px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] min-[1001px]:gap-12">

        {/* Seçilmiş blogun əsas mətnini və məlumatlarını göstəririk */}
        <BlogContentComponent blog={blog} />

        {/* Digər xəbər və ya məqalələrə keçidlər təqdim edirik */}
        <OtherBlogsComponent />
      </div>
    </article>
  );
};

export default BlogDetailSection;
