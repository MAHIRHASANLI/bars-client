import Image, { StaticImageData } from "next/image";

type ProductThumbnailComponentProps = {
  src?: string | StaticImageData | null;
  alt: string;
  badge?: number;
};

const ProductThumbnailComponent = ({
  src,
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
        {src && (
          <Image
            src={src}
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