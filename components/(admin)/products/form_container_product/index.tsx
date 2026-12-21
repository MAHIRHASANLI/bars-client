"use client";

import FormField from "@/components/(admin)/common/form/form_field";
import FormActions from "@/components/(admin)/common/form/form_actions";
import FormBlock from "@/components/(admin)/common/form/form_block";
import ImageAltSection from "@/components/(admin)/common/form/image_alt_section";
import MetaSection from "@/components/(admin)/common/form/meta_section";
import TextareaField from "@/components/(admin)/common/form/textarea_field";
import { useEntityForm } from "@/components/(admin)/common/form/use_entity_form";
import SeoSection from "../../common/form/seo_section";
import {
  createProductInitialValues,
  ProductFormValues,
} from "./product_initial_values";
import {
  brandDatas,
  categorieDatas,
} from "@/api/linklerin_muveqqeti_yerlesmesi";
import { FormMode } from "@/types/common";
import { productSchema } from "@/validations/(admin)/product_validation";
import RichTextField from "@/components/(admin)/common/form/textarea_field";

interface Props {
  product?: ProductFormValues;
  mode: FormMode;
}

const FormContainerProductComponent = ({ product, mode }: Props) => {
  const initialValues = product ?? createProductInitialValues();

  const {
    values: p,
    handleChange,
    setField,
    handleSubmit,
    loading,
    message,
    errors,
  } = useEntityForm(
    initialValues,
    async (data) => {
      if (mode === "create") {
        console.log("Yeni məhsul:", data);
        // POST sorğusu
      } else {
        console.log("Məhsul yenilənir:", data);
        // PUT sorğusu
      }
    },
    productSchema,
  );

  const activeBrands = brandDatas
    .filter((brand) => brand.isPublished)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const sortedCategories = [...categorieDatas].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0),
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Əsas məlumatlar */}
      <FormBlock title="Əsas məlumatlar">
        <FormField
          label="Məhsulun adı"
          name="title"
          value={p.title}
          onChange={handleChange}
          error={errors.title}
          placeholder="Məsələn: BARS Qaz Filtri"
        />

        <FormField
          label="Alt başlıq"
          name="subtitle"
          value={p.subtitle}
          onChange={handleChange}
          error={errors.subtitle}
          placeholder="Məsələn: Sənaye qaz sistemləri üçün qaz filtri"
        />

        {/* <TextareaField
          label="Məhsul haqqında"
          name="description"
          value={p.description ?? ""}
          onChange={handleChange}
          error={errors.description}
          desc="Məhsulun xüsusiyyətlərini və istifadə sahələrini ətraflı təsvir edin."
        /> */}
        <RichTextField
          label="Məhsul haqqında"
          name="description"
          value={p.description ?? ""}
        placeholder="Məsələn: Məhsulun texniki xüsusiyyətlərini və istifadə sahəsini qeyd edin..."
          onChange={(html) => setField("description", html)}
        />
        <FormField
          label="URL ünvanı"
          name="slug"
          value={p.slug}
          onChange={handleChange}
          desc="Məhsulun URL ünvanı"
          error={errors.slug}
          placeholder="bars-qaz-filtri"
        />
      </FormBlock>

      {/* Qiymət və anbar */}
      <FormBlock title="Qiymət və anbar məlumatları">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField
            label="Qiymət (AZN)"
            name="price"
            type="number"
            value={p.price}
            onChange={handleChange}
            error={errors.price}
            placeholder="Məsələn: 85"
          />

          <FormField
            label="Endirimli qiymət (AZN)"
            name="discountPrice"
            type="number"
            value={p.discountPrice ?? ""}
            onChange={handleChange}
            error={errors.discountPrice}
            placeholder="Məsələn: 75"
          />

          <FormField
            label="Anbar qalığı"
            name="stockQuantity"
            type="number"
            value={p.stockQuantity}
            onChange={handleChange}
            error={errors.stockQuantity}
            placeholder="Məsələn: 30"
          />

          <FormField
            label="Məhsul etiketi"
            name="badge"
            value={p.badge ?? ""}
            onChange={handleChange}
            error={errors.badge}
            placeholder="Məsələn: Yeni, Endirimdə, Bestseller"
          />
        </div>
      </FormBlock>

      {/* SEO */}
      <SeoSection values={p} onChange={handleChange} />

      {/* Məhsul şəkilləri */}
      <ImageAltSection
        title="Məhsul şəkilləri"
        images={p.productImages}
        fallbackAlt={p.title}
        onChange={(imgs) => setField("productImages", imgs)}
      />

      {/* Kateqoriya və brend */}
      <FormBlock title="Kateqoriya və brend">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="categoryId"
              className="mb-2 block text-sm font-medium"
            >
              Məhsul kateqoriyası
            </label>

            <select
              id="categoryId"
              name="categoryId"
              value={p.categoryId ?? ""}
              onChange={(e) =>
                setField(
                  "categoryId",
                  e.target.value ? Number(e.target.value) : null,
                )
              }
              className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-blue-500 dark:bg-gray-900 ${
                errors.categoryId
                  ? "border-red-500"
                  : "border-gray-200 dark:border-gray-700"
              }`}
            >
              <option value="">Kateqoriya seçin</option>

              {sortedCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.title}
                </option>
              ))}
            </select>

            {errors.categoryId && (
              <p className="mt-2 text-xs text-red-500">{errors.categoryId}</p>
            )}
          </div>

          <div>
            <label htmlFor="brandId" className="mb-2 block text-sm font-medium">
              Məhsulun brendi
            </label>

            <select
              id="brandId"
              name="brandId"
              value={p.brandId ?? ""}
              onChange={(e) =>
                setField(
                  "brandId",
                  e.target.value ? Number(e.target.value) : null,
                )
              }
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-blue-500 dark:border-gray-700 dark:bg-gray-900"
            >
              <option value="">Brend seçin</option>

              {activeBrands.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>

            {errors.brandId && (
              <p className="mt-2 text-xs text-red-500">{errors.brandId}</p>
            )}
          </div>
        </div>
      </FormBlock>

      {/* Meta məlumatları */}
      <MetaSection
        order={p.order}
        createdAt={p.createdAt}
        isPublished={p.isPublished}
        publishLabel="Məhsul dərc edilib"
        onChange={handleChange}
        onPublishChange={(v) => setField("isPublished", v)}
      />

      <FormActions loading={loading} message={message} />
    </form>
  );
};

export default FormContainerProductComponent;
