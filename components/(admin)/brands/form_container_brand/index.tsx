"use client";

import FormField from "@/components/(admin)/common/form/form_field";
import FormActions from "@/components/(admin)/common/form/form_actions";
import FormBlock from "@/components/(admin)/common/form/form_block";
import MetaSection from "@/components/(admin)/common/form/meta_section";
import { useEntityForm } from "@/components/(admin)/common/form/use_entity_form";

import { FormMode } from "@/types/common";
import { brandSchema } from "@/validations/(admin)/brand_validation";
import { createBrandInitialValues } from "./brand_initial_value";
import { BrandType } from "@/api/linklerin_muveqqeti_yerlesmesi";

interface Props {
  brand?: BrandType;
  mode: FormMode;
}

const FormContainerBrandComponent = ({ brand, mode }: Props) => {
  const initialValues = brand ?? createBrandInitialValues();

  const {
    values: b,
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
        console.log("Yeni brend:", data);
        // POST sorğusu
      } else {
        console.log("Brend yenilənir:", data);
        // PUT sorğusu
      }
    },
    brandSchema,
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Əsas məlumatlar */}
      <FormBlock title="Brend məlumatları">
        <FormField
          label="Brendin adı"
          name="name"
          value={b.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="Məsələn: ELSTER"
        />

        <FormField
          label="Veb-sayt ünvanı"
          name="websiteUrl"
          value={b.websiteUrl ?? ""}
          onChange={handleChange}
          error={errors.websiteUrl}
          desc="Brendin rəsmi veb-sayt ünvanı"
          placeholder="https://example.com"
        />
      </FormBlock>

      {/* Brend loqosu */}
      <FormBlock title="Brend loqosu">
        <FormField
          label="Loqo URL"
          name="logoUrl"
          value={b.logoUrl ?? ""}
          onChange={handleChange}
          error={errors.logoUrl}
          desc="Brend loqosunun şəkil ünvanı"
          placeholder="https://example.com/logo.png"
        />
      </FormBlock>

      {/* Sıralama və aktivlik */}
      <MetaSection
        order={b.order}
        createdAt={b.createdAt}
        isPublished={b.isPublished}
        publishLabel="Brend aktivdir"
        onChange={handleChange}
        onPublishChange={(v) => setField("isPublished", v)}
      />

      {/* Form əməliyyatları */}
      <FormActions loading={loading} message={message} />
    </form>
  );
};

export default FormContainerBrandComponent;
