import { getImageUrl } from "@/utils/image_url";
import Image from "next/image";

type ProductThumbnailComponentProps = {
  imageUrl?: string;
  alt: string;
  badge?: number;
};

const ProductThumbnailComponent = ({
  imageUrl,
  alt,
  badge,
}: ProductThumbnailComponentProps) => {
  return (
    <div className="relative size-18 shrink-0 rounded-md border border-(--line-color) bg-white max-[500px]:size-16">
      {badge !== undefined && (
        <span className="absolute -left-2 -top-2 z-10 flex size-6 items-center justify-center rounded-full bg-[#4b4b4f] text-xs font-semibold text-white">
          {badge}
        </span>
      )}

      <div className="absolute inset-2">
        {imageUrl && (
          <Image
            src={getImageUrl(imageUrl)}
            alt={alt}
            fill
            sizes="72px"
            className="object-contain"
          />
        )}
      </div>
    </div>
  );
};

export default ProductThumbnailComponent;
