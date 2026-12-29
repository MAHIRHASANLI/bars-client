import type { ImageItem } from "@/components/(admin)/common/form/image_alt_section";

export function toFormData<T extends { images: ImageItem[] }>(data: T) {
  const body = new FormData();

  const images = data.images.map(({ file, ...image }) => {
    if (!file) return image; // köhnə şəkil
    body.append("files", file); // yeni şəklin özü
    return { ...image, imageUrl: "" };
  });

  body.append("data", JSON.stringify({ ...data, images }));
  return body;
}