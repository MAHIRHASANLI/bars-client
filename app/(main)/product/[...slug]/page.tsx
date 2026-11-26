import CategoriesContainer from "@/containers/(main)/categories_layout";
import ProductDetailSection from "@/sections/(main)/category_detail";

// URL-dən gələn məhsul parametrlərinin tipini müəyyən edir.
type Props = {
  params: Promise<{
    slug: string[];
  }>;
};

export default function ProductPage({ params }: Props) {
  return (
    <CategoriesContainer>
      <ProductDetailSection params={params} />
    </CategoriesContainer>
  );
}
//<Link
//   href={`/product/saygaclar/rotorsaygaci/${product.slug}`}
// >
//   Məhsula bax
// </Link>
