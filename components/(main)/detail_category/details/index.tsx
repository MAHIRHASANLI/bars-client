import { ProductDetailDtoType } from "@/types/product";
import sanitizeHtml from "sanitize-html";

const DetailsComponent = ({ product }: { product: ProductDetailDtoType }) => {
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
            <div
              className="space-y-3 text-gray-700 [&_a]:text-blue-600 [&_a]:underline [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:text-lg [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5"
              dangerouslySetInnerHTML={{
                __html: sanitizeHtml(product.description ?? ""),
              }}
            />
          </div>
        </dl>
      </div>
    </div>
  );
};

export default DetailsComponent;
