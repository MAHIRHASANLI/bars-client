import CategoriesContainer from "@/containers/(main)/categories_layout";
import ContentCategorySection from "@/sections/(main)/category/content_category_layout";


// Səhifənin URL parametrlərinin tipi.
type Props = {
  params: Promise<{
    slug: string[];
  }>;
};

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  // URL-in tam yolunu yaradırıq.
  const pathname = slug.join("/");
  return (
    <CategoriesContainer>
      <ContentCategorySection pathname={pathname} />
    </CategoriesContainer>
  );
}
