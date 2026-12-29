"use client";

import FormField from "@/components/(admin)/common/form/form_field";
import FormActions from "@/components/(admin)/common/form/form_actions";
import FormBlock from "@/components/(admin)/common/form/form_block";
import ImageAltSection from "@/components/(admin)/common/form/image_alt_section";
import MetaSection from "@/components/(admin)/common/form/meta_section";
import { useEntityForm } from "@/components/(admin)/common/form/use_entity_form";
import SeoSection from "../../common/form/seo_section";
import { createProductInitialValues } from "./product_initial_values";
import { FormMode } from "@/types/common";
import { productSchema } from "@/validations/(admin)/product_validation";
import RichTextareaField from "../../common/form/rich_textarea_field";
import { ProductAdminFormValues } from "@/types/product";
import SelectField from "../../common/select_field";
import CheckboxGroup from "../../common/checkbox_group";
import { useEffect, useState } from "react";
import { getDataAllSection } from "@/api/sections_request";
import { ProductSectionDtoType } from "@/types/section";
import { CategoryChildDtoType } from "@/types/category";
import { getDataAllCategoryChild } from "@/api/categories_request";
import { getDataAllBrands } from "@/api/brands_request";
import {
  postDataProductAdmin,
  putDataProductAdmin,
} from "@/api/products_request";
import { toFormData } from "@/utils/to_form_data";
 

interface Props {
  product?: ProductAdminFormValues;
  mode: FormMode;
}

const FormContainerProductComponent = ({ product, mode }: Props) => {
  const initialValues = product ?? createProductInitialValues();

  const [productSections, setProductSections] = useState<
    ProductSectionDtoType[]
  >([]);
  const [productCategoryChild, setProductCategoryChild] = useState<
    CategoryChildDtoType[]
  >([]);
  const [productBrands, setProductBrands] = useState<CategoryChildDtoType[]>(
    [],
  );

  useEffect(() => {
    getDataAllSection<ProductSectionDtoType>().then(setProductSections);
    getDataAllCategoryChild<CategoryChildDtoType>().then(
      setProductCategoryChild,
    );
    getDataAllBrands<CategoryChildDtoType>().then(setProductBrands);
  }, []);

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
      // Əvvəl şəkillər yüklənir, sonra məhsul saxlanılır
    const body = toFormData({
    ...data,
    discountPrice: Number(data.discountPrice) || null,
    stockQuantity: Number(data.stockQuantity),
    order: Number(data.order),
  });

      if (mode === "create") {
        await postDataProductAdmin(body);
      } else {
        await putDataProductAdmin(data.id, body);
      }
    },
    productSchema,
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

        <RichTextareaField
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
            value={p.price == 0 ? "" : p.price}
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
            value={p.stockQuantity == 0 ? "" : p.stockQuantity}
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
        images={p.images}
        fallbackAlt={p.title}
        error={errors.images}
        onChange={(images) => setField("images", images)}
      />

      {/* Kateqoriya və brend */}
      <FormBlock title="Kateqoriya və brend">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <SelectField
            id="categoryId"
            name="categoryId"
            label="Məhsul kateqoriyası"
            placeholder="Kateqoriya seçin"
            value={p.categoryId}
            options={productCategoryChild.map((category) => ({
              id: category.id,
              title: category.name,
            }))}
            error={errors.categoryId}
            onChange={(value) => setField("categoryId", value ?? 0)}
          />

          <SelectField
            id="brandId"
            name="brandId"
            label="Məhsulun brendi"
            placeholder="Brend seçin"
            value={p.brandId}
            options={productBrands.map((brand) => ({
              id: brand.id,
              title: brand.name,
            }))}
            error={errors.brandId}
            onChange={(value) => setField("brandId", value)}
          />
        </div>
      </FormBlock>

      {/* Məhsulun göstəriləcəyi section-lar */}
      <FormBlock title="Məhsulun göstəriləcəyi section-lar">
        <CheckboxGroup
          options={productSections}
          selectedIds={p.productSectionRelations.map(
            (item) => item.productSectionId,
          )}
          error={errors.productSectionRelations}
          onChange={(selectedIds) =>
            setField(
              "productSectionRelations",
              selectedIds.map((id) => ({ productSectionId: id })),
            )
          }
        />
      </FormBlock>

      {/* Meta məlumatları */}
      <MetaSection
        order={p.order}
        isPublished={p.isPublished}
        mode={mode}
        publishLabel="Məhsul dərc edilib"
        onChange={handleChange}
        onPublishChange={(value) => setField("isPublished", value)}
      />

      <FormActions loading={loading} message={message} />
    </form>
  );
};

export default FormContainerProductComponent;