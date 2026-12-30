import { BreadcrumbItem } from "@/types/common/breadcrumb_type";
import { staticLinks } from "../linklerin_muveqqeti_yerlesmesi";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getCategoryBreadcrumb = async (
  slug: string
): Promise<BreadcrumbItem[]> => {
  const response = await fetch(
    `${API_URL}/api/category/breadcrumb/${encodeURIComponent(slug)}`
  );

  if (!response.ok) {
    const errorText = await response.text();

    console.error("Breadcrumb API Error:", {
      status: response.status,
      message: errorText,
    });

    throw new Error("Category breadcrumb məlumatları alınmadı");
  }

  return response.json();
};

 
export const getPageBreadcrumb = (
  slug: string
): BreadcrumbItem[] => {
  const item = staticLinks.find((item) => item.slug === slug);

  return item ? [item] : [];
};