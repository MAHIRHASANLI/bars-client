import Image from "next/image";
import StickyBasketBarComponent from "@/components/(main)/detail_category/sticky_basket_bar";
import DetailsComponent from "@/components/(main)/detail_category/details";
import QuantitySelectorComponent from "@/components/shared/quantity_selector";
import LikeButtonComponent from "@/components/shared/buttons/btn_like";
import { IoStorefrontOutline } from "react-icons/io5";
import { CiDeliveryTruck } from "react-icons/ci";
import { MdOutlineSecurity } from "react-icons/md";
import ShareComponent from "@/components/(main)/detail_category/shared_component";
import { getPrice } from "@/utils/get_price";
import { getImageUrl } from "@/utils/image_url";
import { ProductDetailDtoType, ProductImageDto } from "@/types/product";

interface Props {
  product: ProductDetailDtoType;
  url: string;
}

const ProductDetailSection = ({ product, url }: Props) => {
  const { hasDiscount, currentPrice } = getPrice(product);

  // Google üçün strukturlaşdırılmış məlumat
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.metaDescription || product.subtitle,
    image: product.images.map((img: ProductImageDto) =>
      getImageUrl(img.imageUrl),
    ),
    sku: String(product.id),
    ...(product.brand && { brand: { "@type": "Brand", name: product.brand } }),
    offers: {
      "@type": "Offer",
      price: product.discountPrice ?? product.price,
      priceCurrency: "AZN",
      availability: `https://schema.org/${product.inStock ? "InStock" : "OutOfStock"}`,
    },
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        {/* Sol: şəkillər */}
        <div className="flex flex-col gap-4">
          {product.images.map((img, i) => (
            <div
              key={img.id}
              className="flex items-center justify-center rounded-2xl bg-(--img-bg-color) p-6"
            >
              <Image
                src={getImageUrl(img.imageUrl)}
                alt={img.altText || product.title}
                width={800}
                height={800}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                className="max-h-96 w-fill object-contain"
              />
            </div>
          ))}
        </div>

        {/* Sağ: məlumat */}
        <div className="flex flex-col gap-6 lg:sticky lg:top-4 lg:self-start">
          <div className="flex flex-col gap-3">
            {product.badge && (
              <span className="w-fit rounded-full bg-(--logo-color) px-3 py-1 text-xs font-semibold uppercase text-white">
                {product.badge}
              </span>
            )}
            <h1 className="text-3xl font-bold leading-tight lg:text-4xl">
              {product.title}
            </h1>
            <p className="line-clamp-2 text-base text-(--secondary-color)">
              {product.subtitle}
            </p>
            <p className="text-sm text-(--color-tone-neutral)">
              Kod: {product.id}
            </p>

            {product.brand && (
              <p className="text-sm text-(--color-tone-neutral)">
                Brend:{" "}
                <span className="font-semibold text-(--color-tone-blue)">
                  {product.brand}
                </span>
                {product.brandCountry && ` (${product.brandCountry})`}
              </p>
            )}

            <p
              className={`text-sm font-semibold ${
                product.inStock
                  ? "text-(--color-tone-green)"
                  : "text-(--color-tone-red)"
              }`}
            >
              {product.inStock ? "Anbarda var" : "Anbarda yoxdur"}
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-(--secondary-color)">
            <LikeButtonComponent item={product} />
            Seçilmişlərə at
          </div>

          <div className="flex items-baseline gap-3">
            <p
              className={`text-3xl font-bold ${hasDiscount ? "text-(--color-tone-orange)" : ""}`}
            >
              {currentPrice} ₼
            </p>
            {hasDiscount && (
              <p className="text-lg text-(--color-tone-neutral) line-through">
                {product.price} ₼ {/* köhnə qiymət */}
              </p>
            )}
          </div>

          {product.inStock && (
            <div>
              <span className="mb-2 block font-semibold">Miqdarı</span>
              <QuantitySelectorComponent
                item={{
                  id: product.id,
                  title: product.title,
                  subtitle: product.subtitle,
                  slug: product.slug,
                  price: product.price,
                  discountPrice: product.discountPrice,
                  badge: product.badge,
                }}
              />
            </div>
          )}

          <div className="flex flex-col gap-3 border-y border-(--line-color) py-4">
            <p className="text-lg font-semibold">Çatdırılma</p>
            <div className="flex flex-col gap-1 text-sm">
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <IoStorefrontOutline className="size-5 text-(--secondary-color)" />
                  Özün götürmə
                </p>
                <p className="mt-px pl-7 text-(--color-tone-green)">
                  Mağazadan təhvil almaq mümkün olacaq.
                </p>
              </div>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
                <CiDeliveryTruck className="size-5 text-(--secondary-color)" />
                Çatdırılma
              </p>
            </div>
          </div>

          <p className="flex items-center gap-2 text-lg font-semibold">
            <MdOutlineSecurity className="size-5 text-(--secondary-color)" />
            Rəsmi zəmanət — 12 ayadək
          </p>

          <ShareComponent url={url} title={product.title} />
        </div>
      </div>

      <DetailsComponent product={product} />

      {product.inStock && (
        <StickyBasketBarComponent product={product} />
      )}
    </section>
  );
};

export default ProductDetailSection;
