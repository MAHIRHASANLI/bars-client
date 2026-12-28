import { ProductType } from "@/types/links";
import { ProductDetail } from "@/types/product";

const DetailsComponent = ({ product }: { product: ProductDetail }) => {
  return (
    <div className="mt-16 border-t border-gray-200 py-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <h3 className="text-2xl font-semibold">Məhsul təsviri</h3>

        <dl className="flex flex-col gap-3 text-base">
          <div className="flex justify-between gap-6 border-b border-dashed border-gray-300 pb-2">
            <dt>Məhsulun adı</dt>
            <dd className="text-right">{product.title}</dd>
          </div>

          <div className="flex justify-between gap-6 border-b border-dashed border-gray-300 pb-2">
            <dt>Qısa təsvir</dt>
            <dd className="text-right">{product.subtitle}</dd>
          </div>

          <div className="flex justify-between gap-6 border-b border-dashed border-gray-300 pb-2">
            <dt>Ətraflı təsvir</dt>
            <dd className="max-w-md text-right">{product.description}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default DetailsComponent;