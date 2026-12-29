import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import ProductDetailSection from "@/sections/(main)/category_detail";
import { getDataProductBySlug } from "@/api/products_request";
import { ProductDetailDtoType } from "@/types/product";
import { getImageUrl } from "@/utils/image_url";

interface Props {
  params: Promise<{ slug: string[] }>;
}

  
const getProduct = cache(async (slug: string) => {
  try {
    return await getDataProductBySlug<ProductDetailDtoType>(slug);
  } catch (error) {
    if (error instanceof Error && error.message.includes("API Error: 404")) notFound();
    throw error;
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug[slug.length - 1]);

  const title = product.metaTitle || product.title;
  const description = product.metaDescription || product.subtitle;
  const image = product.images[0];

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title,
    description,
    alternates: { canonical: `/product/${slug.join("/")}` },
    openGraph: {
      title,
      description,
      images: image ? [getImageUrl(image.imageUrl)] : [],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug[slug.length - 1]);

  return <ProductDetailSection product={product} url={`product/${slug.join("/")}`} />;
}